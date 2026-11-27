import os, tempfile, unittest
from pathlib import Path
import app as module
from app import app, init_db

class ChaatMapAPITests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.NamedTemporaryFile(delete=False); self.tmp.close()
        module.DB_PATH=Path(self.tmp.name)
        init_db(); app.config.update(TESTING=True, SECRET_KEY='test-secret')
        self.client=app.test_client()
    def tearDown(self): os.unlink(self.tmp.name)
    def register(self,email='test@example.com'):
        return self.client.post('/api/register',json={'name':'Test User','email':email,'password':'StrongPass123','area':'Madhapur','role':'foodie'})
    def test_health(self): self.assertEqual(self.client.get('/api/health').status_code,200)
    def test_seeded_vendors(self): self.assertEqual(len(self.client.get('/api/vendors').json),20)
    def test_registration_hashes_password(self):
        self.assertEqual(self.register().status_code,201)
        with app.app_context():
            row=module.connect().execute('SELECT password_hash FROM users').fetchone()
            self.assertNotEqual(row['password_hash'],'StrongPass123')
    def test_duplicate_registration_rejected(self):
        self.register(); self.assertEqual(self.register().status_code,409)
    def test_login_rejects_wrong_password(self):
        self.register(); self.assertEqual(self.client.post('/api/login',json={'email':'test@example.com','password':'wrong'}).status_code,401)
    def test_review_requires_authentication(self):
        r=self.client.post('/api/reviews',json={'vendorId':1,'water':5,'covered':5,'gloves':5,'surroundings':5})
        self.assertEqual(r.status_code,401)
    def test_review_validation_and_persistence(self):
        self.register(); p={'vendorId':1,'water':5,'covered':4,'gloves':5,'surroundings':4,'comment':'Clean stall'}
        self.assertEqual(self.client.post('/api/reviews',json={**p,'water':9}).status_code,400)
        self.assertEqual(self.client.post('/api/reviews',json=p).status_code,201)
        self.assertEqual(len(self.client.get('/api/reviews').json),1)
    def test_fssai_request_requires_authentication(self):
        r=self.client.post('/api/vendors/1/verification',json={'licenseNumber':'12345678901234'})
        self.assertEqual(r.status_code,401)
    def test_fssai_request_is_pending_until_admin_approval(self):
        self.register(); r=self.client.post('/api/vendors/1/verification',json={'licenseNumber':'12345678901234'})
        self.assertEqual(r.status_code,202)
        vendor=self.client.get('/api/vendors').json
        self.assertFalse(next(v for v in vendor if v['id']==1)['fssai'])
    def test_duplicate_vendor_review_rejected(self):
        self.register(); p={'vendorId':1,'water':5,'covered':4,'gloves':5,'surroundings':4}
        self.client.post('/api/reviews',json=p)
        self.assertEqual(self.client.post('/api/reviews',json=p).status_code,409)

if __name__=='__main__': unittest.main(verbosity=2)
