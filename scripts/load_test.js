import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
};

export default function () {
  const baseUrl = __ENV.BASE_URL || 'http://app:80'; 
  const url = `${baseUrl}/`; 

  const getRes = http.get(url);
  check(getRes, {
    'get status is 200': (r) => r.status === 200,
  });

  sleep(1);
}