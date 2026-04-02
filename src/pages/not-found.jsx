import { NavLink } from 'react-router-dom';
import '../styles/pages/not-found.css';

const NotFound = () => {
  return (
    <div className='not-found-container'>
      <div className='not-found-content'>
        <h1 className='not-found-title'>404</h1>
        <p className='not-found-text'>
          Oops! The page you're looking for doesn't exist.
        </p>
        <NavLink to='/' className='underline'>
          Go back home
        </NavLink>
      </div>
    </div>
  );
};

export default NotFound;
