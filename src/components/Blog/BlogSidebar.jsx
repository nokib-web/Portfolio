import React from 'react';
import { Link } from 'react-router-dom';

const BlogSidebar = ({ isOpen, setIsOpen }) => {
  const navItems = [
    { name: 'Home', icon: 'home', link: '/' },
    { name: 'Developer', icon: 'code', link: '/developer' },
    { name: 'Ventures', icon: 'business', link: '/developer#ventures' },
    { name: 'Projects', icon: 'grid_view', link: '/developer#projects' },
    { name: 'Experience', icon: 'work', link: '/developer#experience' },
    { name: 'Skills', icon: 'handyman', link: '/developer#skills' },
    { name: 'Contact', icon: 'mail', link: '/developer#contact' },
  ];

  return (
    <aside
      className={`fixed left-4 top-20 bottom-4 z-30 transition-all duration-300 hidden xl:flex flex-col bg-white dark:bg-[#16181D] border border-[#E6E4DF] dark:border-white/12 overflow-hidden ${
        isOpen ? 'w-56' : 'w-16'
      }`}
    >
      <div className="flex justify-center py-4 shrink-0 border-b border-[#E6E4DF] dark:border-white/10">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          className="inline-flex items-center justify-center w-10 h-10 text-[#60646C] dark:text-slate-300 hover:text-[#18181B] dark:hover:text-white transition-colors"
        >
          <span className="material-icons-outlined text-lg" aria-hidden="true">
            {isOpen ? 'menu_open' : 'menu'}
          </span>
        </button>
      </div>

      <nav className="flex-1 px-2.5 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.link}
            title={item.name}
            className={`flex items-center min-h-[42px] px-2.5 text-[#60646C] dark:text-slate-300 hover:text-[#18181B] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-white/5 transition-colors ${
              isOpen ? 'justify-start gap-3' : 'justify-center'
            }`}
          >
            <span className="material-icons-outlined text-[20px]" aria-hidden="true">
              {item.icon}
            </span>
            {isOpen && (
              <span className="text-xs font-medium uppercase tracking-[0.12em] whitespace-nowrap">
                {item.name}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default BlogSidebar;
