import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { toggleDarkMode, setRole } from '../../store/slices/uiSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.ui.darkMode);
  const role = useSelector((state) => state.ui.role);

  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <header className='site-header'>
      <div className='top-nav-outer'>
        <nav className='top-nav'>
          <div className='top-nav-brand'>
            <span className='top-nav-title'>Expense Tracker</span>
          </div>

          <div className='top-nav-grow' />

          <div className='top-nav-cluster-end'>
            <div className='top-nav-links'>
              <NavLink
                className={({ isActive }) =>
                  `top-nav-link${isActive ? ' top-nav-link--active' : ''}`
                }
                to='/'
                end
              >
                Overview
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  `top-nav-link${isActive ? ' top-nav-link--active' : ''}`
                }
                to='/transactions'
              >
                Transactions
              </NavLink>
            </div>
            <div className='top-nav-actions'>
              <button
                type='button'
                className='top-nav-theme'
                onClick={() => dispatch(toggleDarkMode())}
              >
                {darkMode ? <Sun /> : <Moon />}
              </button>
              <label className='top-nav-role'>
                <select
                  value={role}
                  onChange={(e) => dispatch(setRole(e.target.value))}
                  className='top-nav-select'
                >
                  <option value='admin'>Admin</option>
                  <option value='viewer'>Viewer</option>
                </select>
              </label>
            </div>

            <button
              type='button'
              className='top-nav-burger'
              onClick={() => setDrawerOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </nav>
      </div>

      <div
        className={`nav-drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />

      <aside className={`nav-drawer ${drawerOpen ? 'is-open' : ''}`}>
        <button
          type='button'
          className='nav-drawer-close'
          onClick={() => setDrawerOpen(false)}
        >
          <X size={20} />
        </button>

        <p className='nav-drawer-title'>Navigate</p>
        <NavLink
          to='/'
          end
          className={({ isActive }) =>
            `nav-drawer-link${isActive ? ' is-active' : ''}`
          }
          onClick={() => setDrawerOpen(false)}
        >
          Overview
        </NavLink>
        <NavLink
          to='/transactions'
          className={({ isActive }) =>
            `nav-drawer-link${isActive ? ' is-active' : ''}`
          }
          onClick={() => setDrawerOpen(false)}
        >
          Transactions
        </NavLink>
      </aside>
    </header>
  );
}
