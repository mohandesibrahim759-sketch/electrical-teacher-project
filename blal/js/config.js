// ⚙️ إعدادات التكوين للموقع

const SITE_CONFIG = {
    // المعلومات الأساسية
    site: {
        name: "معلم كهرباء منازل",
        owner: "[اسم الكهربائي]",
        description: "فني كهرباء منازل متخصص - إصلاح أعطال الكهرباء - تركيب وصيانة",
        language: "ar",
        direction: "rtl",
        currency: "SAR",
        timezone: "Asia/Riyadh"
    },

    // معلومات الاتصال
    contact: {
      
         phone: "0596388947",
         whatsapp: "966596388947",
    // ... باقي البيانات

        email: "electrician@example.com",
        address: "[اسم المدينة], المملكة العربية السعودية",
        workingHours: {
            from: "8:00",
            to: "22:00",
            emergency: "24/7"
        }
    },

    // الخدمات
    services: {
        repair: {
            name: "إصلاح الأعطال الكهربائية",
            price: "يبدأ من 50 ريال",
            duration: "1-2 ساعة"
        },
        installation: {
            name: "تركيب الإنارة والإضاءة",
            price: "يبدأ من 80 ريال",
            duration: "2-3 ساعات"
        },
        extension: {
            name: "تمديدات كهربائية جديدة",
            price: "يبدأ من 200 ريال",
            duration: "4-6 ساعات"
        },
        maintenance: {
            name: "صيانة دورية",
            price: "يبدأ من 100 ريال",
            duration: "2-4 ساعات"
        }
    },

    // منطقة الخدمة
    serviceAreas: [
        "حي [الحي 1]",
        "حي [الحي 2]", 
        "حي [الحي 3]",
        "حي [الحي 4]",
        "وجميع أحياء [المدينة]"
    ],

    // إعدادات الوسائط الاجتماعية
    social: {
        whatsapp: "https://wa.me/9665XXXXXXXX",
        phone: "tel:05XXXXXXXX"
    },

    // إعدادات API
    apis: {
        googleMaps: {
            enabled: true,
            apiKey: "YOUR_GOOGLE_MAPS_API_KEY",
            center: { lat: 24.7136, lng: 46.6753 }, // الرياض
            zoom: 11
        },
        analytics: {
            google: "GA_MEASUREMENT_ID",
            enabled: true
        }
    },

    // إعدادات التخزين
    storage: {
        enabled: true,
        version: "1.0.0",
        keys: {
            userPreferences: "user_preferences",
            formData: "contact_form_data",
            serviceRequests: "service_requests"
        }
    },

    // إعدادات الأداء
    performance: {
        lazyLoad: true,
        preloadCritical: true,
        cacheEnabled: true,
        compression: true
    },

    // إعدادات SEO
    seo: {
        metaTags: {
            title: "معلم كهرباء منازل - [اسم الكهربائي] | خدمة 24/7",
            description: "فني كهرباء منازل متخصص - إصلاح أعطال الكهرباء - تركيب وصيانة - خدمة 24 ساعة",
            keywords: "كهربائي, كهربائي منازل, فني كهرباء, معلم كهرباء, إصلاح كهرباء, تركيب إنارة, صيانة كهرباء"
        },
        structuredData: {
            enabled: true,
            type: "Electrician",
            areaServed: "[اسم المدينة]"
        }
    }
};

// 🔧 وظائف التكوين
class ConfigManager {
    constructor() {
        this.config = SITE_CONFIG;
        this.init();
    }

    init() {
        this.applyConfig();
        this.setupDynamicConfig();
    }

    // تطبيق الإعدادات على الموقع
    applyConfig() {
        // تحديث معلومات الاتصال
        this.updateContactInfo();
        
        // تحديث الخدمات
        this.updateServices();
        
        // تطبيق إعدادات SEO
        this.applySEOSettings();
    }

    // تحديث معلومات الاتصال ديناميكياً
    updateContactInfo() {
        const phoneElements = document.querySelectorAll('[data-contact="phone"]');
        const whatsappElements = document.querySelectorAll('[data-contact="whatsapp"]');
        
        phoneElements.forEach(el => {
            if (el.tagName === 'A') {
                el.href = `tel:${this.config.contact.phone}`;
                el.textContent = this.formatPhoneNumber(this.config.contact.phone);
            } else {
                el.textContent = this.formatPhoneNumber(this.config.contact.phone);
            }
        });

        whatsappElements.forEach(el => {
            if (el.tagName === 'A') {
                el.href = this.config.social.whatsapp;
                el.textContent = this.formatPhoneNumber(this.config.contact.whatsapp.replace('966', ''));
            }
        });
    }

    // تحديث الخدمات
    updateServices() {
        const serviceElements = document.querySelectorAll('[data-service]');
        
        serviceElements.forEach(el => {
            const serviceType = el.getAttribute('data-service');
            const serviceData = this.config.services[serviceType];
            
            if (serviceData) {
                if (el.hasAttribute('data-price')) {
                    el.textContent = serviceData.price;
                }
                if (el.hasAttribute('data-duration')) {
                    el.textContent = serviceData.duration;
                }
            }
        });
    }

    // تطبيق إعدادات SEO
    applySEOSettings() {
        // تحديث العنوان والوصف
        if (this.config.seo.metaTags.title) {
            document.title = this.config.seo.metaTags.title;
        }

        // إضافة البيانات المنظمة
        if (this.config.seo.structuredData.enabled) {
            this.addStructuredData();
        }
    }

    // إضافة البيانات المنظمة
    addStructuredData() {
        const structuredData = {
            "@context": "https://schema.org",
            "@type": this.config.seo.structuredData.type,
            "name": this.config.site.owner,
            "description": this.config.site.description,
            "telephone": this.config.contact.phone,
            "areaServed": this.config.seo.structuredData.areaServed,
            "serviceType": "كهرباء منازل",
            "openingHours": "Mo-Su 00:00-23:59",
            "url": window.location.href
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(structuredData);
        document.head.appendChild(script);
    }

    // تنسيق رقم الهاتف
    formatPhoneNumber(phone) {
        return phone.replace(/(\d{2})(\d{3})(\d{4})/, '$1-$2-$3');
    }

    // إعدادات ديناميكية
    setupDynamicConfig() {
        // كشف نوع الجهاز
        this.detectDeviceType();
        
        // كشف الاتصال بالإنترنت
        this.setupOnlineStatus();
        
        // تحميل التكوين من الخادم (إذا لزم الأمر)
        this.loadRemoteConfig();
    }

    // كشف نوع الجهاز
    detectDeviceType() {
        const isMobile = window.innerWidth <= 768;
        this.config.device = {
            type: isMobile ? 'mobile' : 'desktop',
            isMobile: isMobile,
            isDesktop: !isMobile
        };
    }

    // حالة الاتصال بالإنترنت
    setupOnlineStatus() {
        this.config.online = navigator.onLine;
        
        window.addEventListener('online', () => {
            this.config.online = true;
            this.triggerEvent('network:online');
        });

        window.addEventListener('offline', () => {
            this.config.online = false;
            this.triggerEvent('network:offline');
        });
    }

    // تحميل التكوين من الخادم
    async loadRemoteConfig() {
        try {
            const response = await fetch('/api/config.json');
            const remoteConfig = await response.json();
            
            // دمج التكوين
            this.config = { ...this.config, ...remoteConfig };
            this.applyConfig();
            
        } catch (error) {
            console.log('⚠️ لا يمكن تحميل التكوين البعيد، استخدام التكوين المحلي');
        }
    }

    // حدث مخصص
    triggerEvent(eventName, detail = {}) {
        const event = new CustomEvent(eventName, { detail });
        window.dispatchEvent(event);
    }

    // الحصول على قيمة إعداد
    get(key, defaultValue = null) {
        return this.getNestedValue(this.config, key) || defaultValue;
    }

    // تعيين قيمة إعداد
    set(key, value) {
        this.setNestedValue(this.config, key, value);
        this.applyConfig();
    }

    // وظائف مساعدة للقيم المتداخلة
    getNestedValue(obj, key) {
        return key.split('.').reduce((o, i) => o?.[i], obj);
    }

    setNestedValue(obj, key, value) {
        const keys = key.split('.');
        const lastKey = keys.pop();
        const target = keys.reduce((o, i) => o[i] = o[i] || {}, obj);
        target[lastKey] = value;
    }
}

// 🚀 التهيئة
document.addEventListener('DOMContentLoaded', () => {
    window.configManager = new ConfigManager();
});


// 🌍 جعل التكوين متاحاً globally
window.SITE_CONFIG = SITE_CONFIG;
