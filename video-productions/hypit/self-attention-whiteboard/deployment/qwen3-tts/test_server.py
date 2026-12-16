import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
import server


class FakeModel:
    def get_supported_speakers(self):
        return ['serena', 'uncle_fu']

    def get_supported_languages(self):
        return ['chinese', 'english', 'auto']


class ServiceTests(unittest.TestCase):
    def setUp(self):
        server.model = FakeModel()
        server.api_token = 'test-only-token'
        self.client = TestClient(server.app)
        self.headers = {'Authorization': 'Bearer test-only-token'}

    def test_requires_token(self):
        self.assertEqual(self.client.post('/v1/audio/speech', json={'input': '你好'}).status_code, 401)

    def test_rejects_wrong_model_voice_and_format(self):
        for fields in [{'model': 'other'}, {'voice': 'unknown'}, {'response_format': 'mp3'}, {'input': '  '}]:
            response = self.client.post('/v1/audio/speech', headers=self.headers, json={'input': '你好', **fields})
            self.assertEqual(response.status_code, 400)

    def test_limits_input(self):
        response = self.client.post('/v1/audio/speech', headers=self.headers, json={'input': '字'*801})
        self.assertEqual(response.status_code, 422)

    def test_success_returns_wav(self):
        with patch.object(server, 'generate', return_value=(b'RIFF-test', 1.0)):
            response = self.client.post('/v1/audio/speech', headers=self.headers, json={'input': '你好'})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers['content-type'], 'audio/wav')

    def test_failure_does_not_expose_internal_details(self):
        with patch.object(server, 'generate', side_effect=RuntimeError('private detail')):
            response = self.client.post('/v1/audio/speech', headers=self.headers, json={'input': '你好'})
        self.assertEqual(response.status_code, 500)
        self.assertNotIn('private detail', response.text)


if __name__ == '__main__':
    unittest.main()
