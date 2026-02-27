(function() {
    'use strict';

    
    const loadingOverlay = document.getElementById('loadingOverlay');
    const widthDisplay = document.getElementById('widthDisplay');
    const heightDisplay = document.getElementById('heightDisplay');
    const deviceLabel = document.getElementById('deviceLabel');
    const levels = document.querySelectorAll('.level');
    const progressBar = document.getElementById('progressBar');
    const bossAlert = document.getElementById('bossAlert');
    const bossSection = document.getElementById('bossSection');
    
   
    let rafId = null;
    
    
    window.addEventListener('load', () => {
      
        setTimeout(() => {
            loadingOverlay.style.opacity = '0';
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
                loadingOverlay.setAttribute('aria-hidden', 'true');
            }, 1000);
        }, 1500);
        
     
        updateHUD();
        updateScroll();
    });

   
    function updateHUD() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        
        widthDisplay.textContent = w;
        heightDisplay.textContent = h;
        
        
        if (w <= 767) {
            deviceLabel.textContent = 'Mobile';
        } else if (w >= 768 && w <= 1023) {
            deviceLabel.textContent = 'Tablet';
        } else {
            deviceLabel.textContent = 'Desktop';
        }
    }

   
    function updateScroll() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrollTop = window.scrollY;
        
        const scrollPercentage = documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;
        
        
        progressBar.style.width = scrollPercentage + '%';
        
        
        if (rafId) {
            cancelAnimationFrame(rafId);
        }
        
        rafId = requestAnimationFrame(() => {
           
            levels.forEach((level) => {
                const rect = level.getBoundingClientRect();
                if (rect.top < windowHeight * 0.7 && rect.bottom > 0) {
                    if (!level.classList.contains('unlocked')) {
                        level.classList.add('unlocked');
                        level.style.transform = 'scale(1.02)';
                        setTimeout(() => {
                            if (level) level.style.transform = '';
                        }, 300);
                    }
                }
            });
            
         
            const bossRect = bossSection.getBoundingClientRect();
            if (bossRect.top < windowHeight * 0.7) {
                bossSection.classList.add('unlocked');
            }
            
            
            if (scrollPercentage >= 70 && scrollPercentage < 95) {
                bossAlert.classList.add('show');
            } else {
                bossAlert.classList.remove('show');
            }
            
            rafId = null;
        });
    }

    
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

  
    function debounce(func, delay) {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    }

   
    window.addEventListener('scroll', throttle(updateScroll, 80));
    window.addEventListener('resize', debounce(() => {
        updateHUD();
        updateScroll();
    }, 200));
    
    document.addEventListener('DOMContentLoaded', () => {
        updateHUD();
        updateScroll();
    });

 
    document.querySelectorAll('.level-nav').forEach((el, index) => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = levels[index + 1] || bossSection;
            targetSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
        
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.target.click();
            }
        });
    });

   
    [...levels, document.getElementById('hero'), bossSection].forEach(el => {
        if (el) {
            el.addEventListener('mouseenter', () => {
                if (el.classList.contains('unlocked') || el.id === 'hero' || el.classList.contains('boss-section')) {
                    el.style.transform = 'scale(1.01)';
                    el.style.transition = 'transform 0.3s ease';
                }
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        }
    });

    
    bossSection.classList.remove('unlocked');
    
    console.log('✨ Quest initialized with separated levels! ✨');
    console.log('📱 Each level is clearly separated in the layout');
})();