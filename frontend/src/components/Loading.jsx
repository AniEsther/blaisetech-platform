// components/Loading.jsx — simple loading and error messages for data sections.
export function Loading({ text = 'Loading…' }) {
  return <p className="state-msg" role="status">{text}</p>;
}
export function LoadError({ text = 'We could not load this right now. The server may be waking up — please wait a few seconds and refresh the page.' }) {
  return <p className="state-msg error" role="alert">{text}</p>;
}
