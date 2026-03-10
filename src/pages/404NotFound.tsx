import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div>
      <h1>Pagina nu a fost gasita</h1>
      <Link to={'/'}>
        <button>Mergi inapoie la pagina principalas</button>
      </Link>
    </div>
  );
};

export default NotFound;
