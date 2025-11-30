
<template>
<body>
    <header>
        <div class="container">
            <nav>
                <div class="logo">
                    <span class="logo-icon">🌿</span>
                    СФЕРиТА
                </div>
                <ul class="nav-links">
                    <li><a href="#features">Преимущества</a></li>
                    <li><a href="#products">Системы</a></li>
                    <li><a href="#about">О нас</a></li>
                    <li><a href="#contact">Контакты</a></li>
                </ul>
                <div class="nav-cta">
                    <a href="#consult" class="btn btn-primary">Консультация</a>
                </div>
            </nav>
        </div>
    </header>
    
    <section class="hero" id="home">
        <div class="container">
            <div class="hero-content">
                <div class="hero-text">
                    <h1>Выращивайте растения без земли с умными гидропонными системами</h1>
                    <p>Наши решения позволяют получать урожай быстрее, экономить воду и выращивать растения в любом помещении круглый год.</p>
                    <div class="hero-cta">
                        <a href="#products" class="btn btn-primary btn-lg">Наши предложения</a>
                        <!-- <a href="#consult" class="btn btn-outline btn-lg">Консультация</a> -->
                        <a href="#" class="btn btn-white btn-lg" @click.prevent="openModal">Получить консультацию</a>
                    </div>
                </div>
                <div class="hero-image">
                    <img src="https://iimg.su/s/10/th_TI4WNFEnunZiEUhqmGho4gNRUR8GqoFro4g0BMxD.jpg" alt="Гидропонная система">
                </div>
            </div>
        </div>
    </section>


    <!-- Модальное окно консультации -->
    <div v-if="isModalOpen" class="modal-overlay">
        <div class="modal-content">
            <button class="modal-close" @click="closeModal">&times;</button>
            <div style="margin-bottom: 20px">
                <h2 class="form-title">Получить консультацию</h2>
            </div>
            <form @submit.prevent="submitConsultForm" id="consultForm">
                <div class="form-group">
                    <label for="tiers" class="form-label">Количество ярусов:</label>
                    <input type="number" id="tiers" class="form-input" min="1" max="10" v-model="form.tiers" @input="validateNumber('tiers')">
                </div>
                
                <div class="form-group">
                    <label for="plants" class="form-label">Количество мест под растения:</label>
                    <input type="number" id="plants" class="form-input" min="1" v-model="form.plants" @input="validateNumber('plants')">
                </div>
                
                <div class="form-group">
                    <label for="lamps" class="form-label">Количество ламп:</label>
                    <input type="number" id="lamps" class="form-input" min="1" v-model="form.lamps" @input="validateNumber('lamps')">
                </div>
                
                <div class="form-group">
                    <label for="color-temp" class="form-label">Цветовая температура:</label>
                    <select id="color-temp" class="form-input" v-model="form.colorTemp">
                        <option value="5000">5000 К</option>
                        <option value="4000">4000 К</option>
                        <option value="2000">2000 К</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Наличие досветки:</label>
                    <select class="form-input" v-model="form.lighting">
                        <option value="740">740 нм</option>
                        <option value="660">660 нм</option>
                        <option value="440">440 нм</option>
                        <option value="390">390 нм</option>
                        <option value="none">Отсутствует</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Туманообразующая установка:</label>
                    <select class="form-input"  v-model="form.fogSystem ">
                        <option value="yes">Да</option>
                        <option value="no">Нет</option>
                        <option value="partial">Частично</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="email" class="form-label">Контактные данные (почта):</label>
                    <input type="email" id="email" class="form-input" placeholder="example@mail.com" required v-model="form.email">
                </div>
                
                <div class="form-group">
                    <label for="name" class="form-label">Как мы можем к вам обращаться?:</label>
                    <input type="text" id="name" class="form-input" placeholder="Ваше имя" required v-model="form.name">
                </div>
                
                <button type="submit" class="submit-btn" :disabled="!isFormValid">Отправить заявку</button>
            </form>
        </div>
    </div>
    
    
    <section class="features" id="features">
        <div class="container">
            <div class="section-header">
                <h2>Почему гидропоника - это будущее</h2>
                <p>Современные технологии выращивания растений предлагают неоспоримые преимущества</p>
            </div>
            
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">🚀</div>
                    <h3>Ускоренный рост</h3>
                    <p>Растения развиваются на 30-50% быстрее благодаря оптимальному питанию и аэрации корневой системы</p>
                </div>
                
                <div class="feature-card">
                    <div class="feature-icon">💧</div>
                    <h3>Экономия воды</h3>
                    <p>Используйте до 90% меньше воды по сравнению с традиционным выращиванием в почве</p>
                </div>
                
                <div class="feature-card">
                    <div class="feature-icon">🏙️</div>
                    <h3>Для города</h3>
                    <p>Выращивайте свежие овощи и зелень прямо в квартире, на балконе или в подвале</p>
                </div>
                
                <div class="feature-card">
                    <div class="feature-icon">🌞</div>
                    <h3>Круглый год</h3>
                    <p>Не зависит от сезона и погодных условий - свежие продукты всегда под рукой</p>
                </div>
                
                <div class="feature-card">
                    <div class="feature-icon">🧑‍🌾</div>
                    <h3>Простота ухода</h3>
                    <p>Автоматизированные системы требуют минимального вмешательства</p>
                </div>
                
                <div class="feature-card">
                    <div class="feature-icon">🍃</div>
                    <h3>Экологично</h3>
                    <p>Без пестицидов и гербицидов - только чистые и полезные продукты</p>
                </div>
            </div>
        </div>
    </section>

    <section class="about" id="about" ref="aboutSection">
        <div class="container">
            <div class="section-header">
                <h2>О компании СФЕРиТА</h2>
                <p>Наша миссия - сделать передовые технологии гидропоники доступными каждому</p>
            </div>
            
            <div class="about-content">
                <div class="about-text">
                    <p>Мы - команда энтузиастов и профессиональных агрономов, объединенных идеей устойчивого земледелия будущего. С 2020 года разрабатываем интеллектуальные системы для выращивания растений без почвы.</p>
                    
                    <h3>Наши принципы:</h3>
                    <ul>
                        <li>Использование только экологичных материалов</li>
                        <li>Инновации, подтвержденные научными исследованиями</li>
                        <li>Доступность технологий для домашнего использования</li>
                    </ul>
                </div>
                
                <div 
                    class="about-image" 
                    :class="{ 'animated': isImageVisible }"
                >
                    <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Команда агрономов за работой">
                </div>
            </div>
        </div>
    </section>

    
    <section class="products" id="products">
        <div class="container">
            <div class="section-header">
                <h2>Наши предложения</h2>
                <p>Подберите идеальное решение для ваших потребностей</p>
            </div>
            
            <div class="products-grid">
                <div class="product-card product-card-full">
                    <div class="product-image" style="background-image: url('https://iimg.su/s/10/th_Ibfxj0ygV3ufIXEeIacYhOAIo4c1maAhVST3PND0.png');">
                        <span class="product-badge">Эксклюзив</span>
                    </div>
                    <div class="product-info">
                        <h3>Гидропонная система "СФЕРиТА"</h3>
                        <p>Инновационная горизонтальная гидропонная система для максимального использования пространства. Идеально подходит для домашнего и коммерческого использования.</p>
                        <div class="product-meta">
                            <a href="#consult" class="btn btn-primary">Заказать</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="specs">
        <div class="container">
            <div class="section-header">
                <h2>Характеристики гидропонной системы</h2>
                <p>Все необходимое для эффективного выращивания растений</p>
            </div>
            
            <div class="specs-grid">
                <div class="spec-card">
                    <h4>Количество ярусов</h4>
                    <p>4 удобных яруса для размещения растений с регулируемым расстоянием между уровнями</p>
                </div>
                
                <div class="spec-card">
                    <h4>Освещение</h4>
                    <p>Мощные LED-лампы 45W с полным спектром света для всех стадий роста растений</p>
                </div>
                
                <div class="spec-card">
                    <h4>Вместимость</h4>
                    <p>До 24 растений на ярус (96 растений в системе) с возможностью регулировки под разные культуры</p>
                </div>
                
                <div class="spec-card">
                    <h4>Автоматизация</h4>
                    <p>Умный таймер полива, контроль pH и EC, автоматическое поддержание оптимальных условий</p>
                </div>
                
                <div class="spec-card">
                    <h4>Габариты</h4>
                    <p>Высота: 180 см, Ширина: 60 см, Глубина: 40 см (регулируется под ваше пространство)</p>
                </div>
                
                <div class="spec-card">
                    <h4>Энергопотребление</h4>
                    <p>Экономичные LED-лампы потребляют всего 180W для всей системы</p>
                </div>
                
                <div class="spec-card">
                    <h4>Материалы</h4>
                    <p>Прочный пищевой пластик и нержавеющая сталь, безопасные для растений и окружающей среды</p>
                </div>
                
                <div class="spec-card">
                    <h4>Гарантия</h4>
                    <p>2 года гарантии на все компоненты системы и техническую поддержку 24/7</p>
                </div>
            </div>
        </div>
    </section>
    
    <section class="cta" id="consult">
        <div class="cta-pattern"></div>
        <div class="container">
            <div class="cta-content">
                <h2>Готовы начать выращивать по-новому?</h2>
                <p>Наши эксперты помогут подобрать идеальную систему для ваших нужд и ответят на все вопросы</p>
                <a href="#contact" class="btn btn-white btn-lg">Получить консультацию</a>
            </div>
        </div>
    </section>
    
    <footer id="contact">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-about">
                    <div class="footer-logo">
                        <span class="footer-logo-icon">🌿</span>
                        СФЕРиТА
                    </div>
                    <p>Инновационные решения для умного выращивания растений без земли. Качество, надежность и современные технологии.</p>
                    <div class="social-links">
                        <a href="#" class="social-link">📱</a>
                        <a href="#" class="social-link">💻</a>
                        <a href="#" class="social-link">📸</a>
                        <a href="#" class="social-link">🎥</a>
                    </div>
                </div>
                
                <div class="footer-links">
                    <h3>Меню</h3>
                    <ul>
                        <li><a href="#home">Главная</a></li>
                        <li><a href="#features">Преимущества</a></li>
                        <li><a href="#products">Системы</a></li>
                        <li><a href="#about">О нас</a></li>
                        <li><a href="#contact">Контакты</a></li>
                    </ul>
                </div>
                
                <div class="footer-links">
                    <h3>Поддержка</h3>
                    <ul>
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Доставка</a></li>
                        <li><a href="#">Гарантия</a></li>
                        <li><a href="#">Оплата</a></li>
                        <li><a href="#">Возврат</a></li>
                    </ul>
                </div>
                
                <div class="footer-contact">
                    <h3>Контакты</h3>
                    <!-- <p><span class="contact-icon">📍</span>Адрес</p> -->
                     <p><span class="contact-icon"></span></p>
                    <p><span class="contact-icon">📞</span>+7 911 561-32-11</p>
                    <p><span class="contact-icon">✉️</span>ooo.sferita@yandex.ru</p>
                    <p><span class="contact-icon">🕒</span>Пн-Пт: 9:00 - 18:00</p>
                </div>
            </div>
            
            <div class="footer-bottom">
                <div class="importan-text">
                  <div class="container-image-footer"><img src="./assets/umnik.jpg" alt="Иконка" style="width: 130px; height: 130px; border-radius: 100px;"></div>
                  <div class="container-text-footer"><p>Проект выполнен при поддержке Федерального государственного бюджетного учреждения "Фонд содействия развитию малых форм предприятий в 
                    научно-технической сфере в рамках программы "Студенческий стартап" федерального проекта "Платформа" университетского технологического предпринимательства"</p>
                  </div>
                  <!-- <div class="container-image-footer"><img src="./assets/umnik.jpg" alt="Иконка" style="width: 130px; height: 130px; border-radius: 100px;"></div> -->
                </div>
                <!-- <br> -->
                <p>&copy; 2025 СФЕРиТА. Все права защищены. | Политика конфиденциальности</p>
            </div>
        </div>
    </footer>
</body>
</template>

<script>
import axios from 'axios';

export default {
    name: 'App',
    data() {
        return {
            isImageVisible: false,
            isModalOpen: false,
            form: {
                tiers: '',
                plants: '',
                lamps: '',
                colorTemp: '5000',
                lighting: 'none',
                fogSystem: 'no',
                email: '',
                name: ''
            }
        }
    },
    computed: {
        isFormValid() {
            return this.form.email && this.form.name;
        }
    },
    mounted() {
        this.setupAnimationObserver();
    },
    methods: {
        setupAnimationObserver() {
            const options = {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.isImageVisible = true;
                        observer.unobserve(entry.target);
                    }
                });
            }, options);

            const aboutImage = document.querySelector('.about-image');
            if (aboutImage) {
                observer.observe(aboutImage);
            }
        },
        
        openModal() {
            this.isModalOpen = true;
            document.body.style.overflow = 'hidden';
        },
        
        closeModal() {
            this.isModalOpen = false;
            document.body.style.overflow = '';
            this.resetForm();
        },
        
        validateNumber(field) {
            if (this.form[field] < 1) {
                this.form[field] = 1;
            }
        },
        
        async submitConsultForm() {
            if (!this.isFormValid) {
                return;
            }

            try {
                // Формируем сообщение для Telegram
                const message = `
📋 Новая заявка на консультацию:

👤 Имя: ${this.form.name}
📧 Email: ${this.form.email}

📊 Параметры системы:
• Количество ярусов: ${this.form.tiers || 'не указано'}
• Количество растений: ${this.form.plants || 'не указано'}
• Количество ламп: ${this.form.lamps || 'не указано'}
• Цветовая температура: ${this.form.colorTemp} К
• Досветка: ${this.form.lighting}
• Туманообразующая установка: ${this.form.fogSystem}

🕒 Время отправки: ${new Date().toLocaleString()}
                `;

                // Отправляем в Telegram
                await this.sendToTelegram(message);
                
                // Закрываем модальное окно
                this.closeModal();
                
            } catch (error) {
                console.error('Ошибка при отправке формы:', error);
                // Можно добавить красивое уведомление вместо alert
            }
        },
        
        async sendToTelegram(message) {
            const TELEGRAM_BOT_TOKEN = '8272539755:AAHKZjHhtwMfWms7jErNi37KqokbQYLzBQg';
            const TELEGRAM_CHAT_ID = '-1003248816286';
            
            const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
            
            try {
                await axios.post(url, {
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: 'HTML'
                });
            } catch (error) {
                console.error('Ошибка отправки в Telegram:', error);
                throw new Error('Не удалось отправить заявку в Telegram');
            }
        },
        
        resetForm() {
            this.form = {
                tiers: '',
                plants: '',
                lamps: '',
                colorTemp: '5000',
                lighting: 'none',
                fogSystem: 'no',
                email: '',
                name: ''
            };
        }
    }
}
</script>


<style scoped>

</style>

