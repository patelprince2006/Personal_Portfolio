import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const IntersectObserver = () => {
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('intersect');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
        }
      );

      document.querySelectorAll('*').forEach((el) => {
        if (el.classList.toString().includes('intersect:')) {
          observer.observe(el);
        }
      });

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, [location]);

  return null;
};

export default IntersectObserver;
