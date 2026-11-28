import { timingSafeEqual } from 'node:crypto';
export function isInternalRequest(request:Request) {
 const expected=process.env.INTERNAL_REQUEST_SECRET;
 if(!expected) throw new Error('Internal request authentication is not configured.');
 const actual=Buffer.from(request.headers.get('x-internal-secret')||''); const wanted=Buffer.from(expected);
 return actual.length===wanted.length && timingSafeEqual(actual,wanted);
}
