document.addEventListener('DOMContentLoaded', function() {
    const accordionItems = document.querySelectorAll('.accordion-item');
    const nestedAccordionItems = document.querySelectorAll('.nested-accordion-item');
    
    // Обработка основных аккордеонов
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        
        header.addEventListener('click', function() {
            // Закрываем все остальные основные аккордеоны
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    // Закрываем все вложенные аккордеоны в закрываемом блоке
                    const nestedItems = otherItem.querySelectorAll('.nested-accordion-item');
                    nestedItems.forEach(nestedItem => {
                        nestedItem.classList.remove('active');
                    });
                }
            });
            
            // Переключаем текущий аккордеон
            item.classList.toggle('active');
        });
    });
    
    // Обработка вложенных аккордеонов
    nestedAccordionItems.forEach(item => {
        const header = item.querySelector('.nested-accordion-header');
        
        header.addEventListener('click', function(e) {
            e.stopPropagation(); // Предотвращаем срабатывание родительского аккордеона
            
            // Закрываем другие вложенные аккордеоны в той же группе
            const parentContent = item.closest('.accordion-content');
            if (parentContent) {
                const siblings = parentContent.querySelectorAll('.nested-accordion-item');
                siblings.forEach(sibling => {
                    if (sibling !== item && sibling.classList.contains('active')) {
                        sibling.classList.remove('active');
                    }
                });
            }
            
            // Переключаем текущий вложенный аккордеон
            item.classList.toggle('active');
        });
    });
    
    // Анимация появления страницы
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
    
    // Добавляем анимацию для вложенных элементов при открытии
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                if (mutation.target.classList.contains('active')) {
                    const links = mutation.target.querySelectorAll('.download-link');
                    links.forEach((link, index) => {
                        link.style.animationDelay = `${index * 0.1}s`;
                        link.classList.add('fade-in');
                    });
                }
            }
        });
    });
    
    nestedAccordionItems.forEach(item => {
        observer.observe(item, { attributes: true });
    });
});