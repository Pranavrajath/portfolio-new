import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="notfound" role="alert">
      <h2>That page isn’t here.</h2>
      <p>The link may be old or mistyped.</p>
      <Link className="btn btn-solid" to="/">Go to the homepage</Link>
    </div>
  );
}
