// ========== FORMS JAVASCRIPT ==========

// DOM Ready Function for Forms
document.addEventListener('DOMContentLoaded', function() {
    initFormValidation();
    initContactForm();
    initNewsletterForm();
    initFileUploads();
    initPasswordToggle();
    initFormAnimations();
});

// ========== FORM VALIDATION ==========
function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        const submitBtn = form.querySelector('button[type="submit"]');
        
        // Real-time validation
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearError);
            
            // Special handling for select elements
            if (input.tagName === 'SELECT') {
                input.addEventListener('change', validateField);
            }
        });
        
        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            inputs.forEach(input => {
                if (!validateField.call(input)) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                // Form is valid, you can submit it here
                console.log('Form is valid, submitting...');
                submitForm(form);
            } else {
                // Scroll to first error
                const firstError = form.querySelector('.form-control-error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
                
                // Show error message
                showFormMessage(form, 'Harap perbaiki kesalahan di atas.', 'error');
            }
        });
    });
    
    // Validate individual field
    function validateField() {
        const field = this;
        const value = field.value.trim();
        const isRequired = field.hasAttribute('required');
        const type = field.getAttribute('type');
        const minLength = field.getAttribute('minlength');
        const maxLength = field.getAttribute('maxlength');
        const pattern = field.getAttribute('pattern');
        let isValid = true;
        let errorMessage = '';
        
        // Clear previous error
        clearError.call(field);
        
        // Required field validation
        if (isRequired && !value) {
            isValid = false;
            errorMessage = field.getAttribute('data-required-message') || 'Field ini wajib diisi.';
        }
        
        // Email validation
        if (isValid && type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = field.getAttribute('data-email-message') || 'Format email tidak valid.';
            }
        }
        
        // URL validation
        if (isValid && type === 'url' && value) {
            try {
                new URL(value);
            } catch {
                isValid = false;
                errorMessage = field.getAttribute('data-url-message') || 'Format URL tidak valid.';
            }
        }
        
        // Phone validation (basic)
        if (isValid && type === 'tel' && value) {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = field.getAttribute('data-phone-message') || 'Format telepon tidak valid.';
            }
        }
        
        // Length validation
        if (isValid && value) {
            if (minLength && value.length < minLength) {
                isValid = false;
                errorMessage = field.getAttribute('data-minlength-message') || 
                              `Minimal ${minLength} karakter.`;
            }
            
            if (maxLength && value.length > maxLength) {
                isValid = false;
                errorMessage = field.getAttribute('data-maxlength-message') || 
                              `Maksimal ${maxLength} karakter.`;
            }
        }
        
        // Pattern validation
        if (isValid && pattern && value) {
            const regex = new RegExp(pattern);
            if (!regex.test(value)) {
                isValid = false;
                errorMessage = field.getAttribute('data-pattern-message') || 'Format tidak valid.';
            }
        }
        
        // Password confirmation
        if (isValid && field.hasAttribute('data-confirm')) {
            const confirmField = document.getElementById(field.getAttribute('data-confirm'));
            if (confirmField && value !== confirmField.value) {
                isValid = false;
                errorMessage = field.getAttribute('data-confirm-message') || 'Password tidak cocok.';
            }
        }
        
        // Show error if invalid
        if (!isValid) {
            showFieldError(field, errorMessage);
        } else {
            showFieldSuccess(field);
        }
        
        return isValid;
    }
    
    // Show field error
    function showFieldError(field, message) {
        field.classList.add('form-control-error');
        field.classList.remove('form-control-success');
        
        // Remove existing error message
        const existingError = field.parentElement.querySelector('.form-error');
        if (existingError) existingError.remove();
        
        // Add error message
        const errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.textContent = message;
        errorElement.setAttribute('role', 'alert');
        
        field.parentElement.appendChild(errorElement);
        
        // Focus field for screen readers
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', errorElement.id || '');
    }
    
    // Show field success
    function showFieldSuccess(field) {
        field.classList.remove('form-control-error');
        field.classList.add('form-control-success');
        
        // Remove existing error message
        const existingError = field.parentElement.querySelector('.form-error');
        if (existingError) existingError.remove();
        
        field.setAttribute('aria-invalid', 'false');
    }
    
    // Clear field error
    function clearError() {
        this.classList.remove('form-control-error');
        
        const errorElement = this.parentElement.querySelector('.form-error');
        if (errorElement) errorElement.remove();
        
        this.setAttribute('aria-invalid', 'false');
    }
}

// ========== CONTACT FORM ==========
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        
        // Simulate API call (replace with actual fetch)
        setTimeout(() => {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showFormMessage(contactForm, 
                'Pesan Anda telah berhasil dikirim! Tim kami akan menghubungi Anda dalam 24 jam.', 
                'success'
            );
            
            // Reset form
            contactForm.reset();
            
            // Scroll to success message
            const successMessage = contactForm.querySelector('.form-success');
            if (successMessage) {
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            
            // Log data (in real app, send to server)
            console.log('Contact form submitted:', data);
            
        }, 1500);
    });
    
    // Add character counter for message textarea
    const messageTextarea = contactForm.querySelector('#message');
    if (messageTextarea) {
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.style.fontSize = 'var(--text-sm)';
        counter.style.color = 'var(--text-tertiary)';
        counter.style.textAlign = 'right';
        counter.style.marginTop = 'var(--space-1)';
        
        messageTextarea.parentElement.appendChild(counter);
        
        function updateCounter() {
            const length = messageTextarea.value.length;
            const maxLength = messageTextarea.getAttribute('maxlength') || 1000;
            counter.textContent = `${length}/${maxLength} karakter`;
            
            if (length > maxLength * 0.9) {
                counter.style.color = 'var(--warning-500)';
            } else {
                counter.style.color = 'var(--text-tertiary)';
            }
        }
        
        messageTextarea.addEventListener('input', updateCounter);
        updateCounter(); // Initial update
    }
}

// ========== NEWSLETTER FORM ==========
function initNewsletterForm() {
    const newsletterForms = document.querySelectorAll('form[data-newsletter]');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput?.value.trim();
            
            if (!email) return;
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormMessage(this, 'Format email tidak valid.', 'error');
                return;
            }
            
            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success
                showFormMessage(this, 
                    'Terima kasih! Anda telah berlangganan newsletter kami.', 
                    'success'
                );
                
                // Reset form
                this.reset();
                
                // Log subscription
                console.log('Newsletter subscription:', email);
                
            }, 1000);
        });
    });
}

// ========== FILE UPLOADS ==========
function initFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        const container = input.closest('.form-group') || input.parentElement;
        
        // Create custom file upload UI
        const customUpload = document.createElement('div');
        customUpload.className = 'custom-file-upload';
        customUpload.innerHTML = `
            <div class="file-preview"></div>
            <div class="file-info">
                <span class="file-name">Pilih file...</span>
                <span class="file-size"></span>
            </div>
            <button type="button" class="btn btn-outline btn-small">
                <i class="fas fa-upload"></i> Upload
            </button>
        `;
        
        // Hide original input
        input.style.display = 'none';
        container.appendChild(customUpload);
        
        const fileName = customUpload.querySelector('.file-name');
        const fileSize = customUpload.querySelector('.file-size');
        const preview = customUpload.querySelector('.file-preview');
        const uploadBtn = customUpload.querySelector('button');
        
        // Trigger file input when custom button is clicked
        uploadBtn.addEventListener('click', () => input.click());
        
        // Update UI when file is selected
        input.addEventListener('change', function() {
            const file = this.files[0];
            
            if (file) {
                // Show file info
                fileName.textContent = file.name;
                fileSize.textContent = formatFileSize(file.size);
                
                // Show preview for images
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        preview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                        preview.classList.add('has-image');
                    };
                    reader.readAsDataURL(file);
                } else {
                    const icon = getFileIcon(file.type);
                    preview.innerHTML = `<i class="${icon}"></i>`;
                    preview.classList.remove('has-image');
                }
                
                // Add success class
                customUpload.classList.add('has-file');
            } else {
                // Reset
                fileName.textContent = 'Pilih file...';
                fileSize.textContent = '';
                preview.innerHTML = '';
                preview.classList.remove('has-image');
                customUpload.classList.remove('has-file');
            }
        });
    });
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    function getFileIcon(fileType) {
        const icons = {
            'pdf': 'fas fa-file-pdf',
            'word': 'fas fa-file-word',
            'excel': 'fas fa-file-excel',
            'powerpoint': 'fas fa-file-powerpoint',
            'archive': 'fas fa-file-archive',
            'text': 'fas fa-file-alt',
            'default': 'fas fa-file'
        };
        
        if (fileType.includes('pdf')) return icons.pdf;
        if (fileType.includes('word') || fileType.includes('document')) return icons.word;
        if (fileType.includes('excel') || fileType.includes('spreadsheet')) return icons.excel;
        if (fileType.includes('powerpoint') || fileType.includes('presentation')) return icons.powerpoint;
        if (fileType.includes('zip') || fileType.includes('rar') || fileType.includes('archive')) return icons.archive;
        if (fileType.includes('text')) return icons.text;
        
        return icons.default;
    }
    
    // Add CSS for custom file upload
    const style = document.createElement('style');
    style.textContent = `
        .custom-file-upload {
            display: flex;
            align-items: center;
            gap: var(--space-3);
            padding: var(--space-3);
            border: 2px dashed var(--border-medium);
            border-radius: var(--radius-lg);
            transition: all var(--transition-fast);
            cursor: pointer;
        }
        
        .custom-file-upload:hover {
            border-color: var(--primary-400);
            background-color: var(--primary-50);
        }
        
        .custom-file-upload.has-file {
            border-color: var(--success-400);
            background-color: var(--success-50);
        }
        
        .file-preview {
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: var(--bg-tertiary);
            border-radius: var(--radius);
            overflow: hidden;
        }
        
        .file-preview img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .file-preview i {
            font-size: var(--text-lg);
            color: var(--text-tertiary);
        }
        
        .file-info {
            flex: 1;
            min-width: 0;
        }
        
        .file-name {
            display: block;
            font-weight: var(--font-medium);
            color: var(--text-primary);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        
        .file-size {
            display: block;
            font-size: var(--text-sm);
            color: var(--text-tertiary);
        }
    `;
    document.head.appendChild(style);
}

// ========== PASSWORD TOGGLE ==========
function initPasswordToggle() {
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    
    passwordInputs.forEach(input => {
        const container = input.parentElement;
        
        // Create toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'password-toggle';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
        toggleBtn.setAttribute('aria-label', 'Tampilkan password');
        
        container.style.position = 'relative';
        toggleBtn.style.position = 'absolute';
        toggleBtn.style.right = '10px';
        toggleBtn.style.top = '50%';
        toggleBtn.style.transform = 'translateY(-50%)';
        toggleBtn.style.background = 'none';
        toggleBtn.style.border = 'none';
        toggleBtn.style.color = 'var(--text-tertiary)';
        toggleBtn.style.cursor = 'pointer';
        toggleBtn.style.padding = '5px';
        
        container.appendChild(toggleBtn);
        
        // Toggle password visibility
        toggleBtn.addEventListener('click', function() {
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            
            this.innerHTML = isPassword ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
            this.setAttribute('aria-label', isPassword ? 'Sembunyikan password' : 'Tampilkan password');
            
            // Add/remove active class
            this.classList.toggle('active', isPassword);
        });
    });
}

// ========== FORM ANIMATIONS ==========
function initFormAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach(group => {
        const input = group.querySelector('input, select, textarea');
        
        if (input) {
            // Add focus effect
            input.addEventListener('focus', function() {
                group.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (!this.value) {
                    group.classList.remove('focused');
                }
            });
            
            // Check initial value
            if (input.value) {
                group.classList.add('has-value');
            }
            
            input.addEventListener('input', function() {
                if (this.value) {
                    group.classList.add('has-value');
                } else {
                    group.classList.remove('has-value');
                }
            });
        }
    });
}

// ========== HELPER FUNCTIONS ==========
function showFormMessage(form, message, type = 'info') {
    // Remove existing messages
    const existingMessages = form.querySelectorAll('.form-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `form-message form-message-${type}`;
    messageElement.setAttribute('role', 'alert');
    messageElement.innerHTML = `
        <i class="fas fa-${getMessageIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // Add CSS for message element
    if (!document.querySelector('#form-message-styles')) {
        const style = document.createElement('style');
        style.id = 'form-message-styles';
        style.textContent = `
            .form-message {
                padding: var(--space-3);
                border-radius: var(--radius);
                margin: var(--space-4) 0;
                display: flex;
                align-items: flex-start;
                gap: var(--space-2);
                animation: slideIn 0.3s ease;
            }
            
            .form-message i {
                margin-top: 2px;
                flex-shrink: 0;
            }
            
            .form-message-success {
                background-color: var(--success-50);
                color: var(--success-800);
                border: 1px solid var(--success-200);
            }
            
            .form-message-error {
                background-color: var(--error-50);
                color: var(--error-800);
                border: 1px solid var(--error-200);
            }
            
            .form-message-warning {
                background-color: var(--warning-50);
                color: var(--warning-800);
                border: 1px solid var(--warning-200);
            }
            
            .form-message-info {
                background-color: var(--info-50);
                color: var(--info-800);
                border: 1px solid var(--info-200);
            }
            
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Insert message at the beginning of the form
    form.insertBefore(messageElement, form.firstChild);
    
    // Auto-remove after 5 seconds
    if (type !== 'error') {
        setTimeout(() => {
            messageElement.style.opacity = '0';
            messageElement.style.transform = 'translateY(-10px)';
            setTimeout(() => messageElement.remove(), 300);
        }, 5000);
    }
}

function getMessageIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function submitForm(form) {
    // This is where you would normally send the form data to a server
    // For demonstration, we'll simulate an API call
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    console.log('Form data:', data);
    
    // Show success message
    showFormMessage(form, 'Form berhasil dikirim!', 'success');
    
    // Reset form
    setTimeout(() => {
        form.reset();
        
        // Reset custom file uploads
        const customUploads = form.querySelectorAll('.custom-file-upload');
        customUploads.forEach(upload => {
            upload.classList.remove('has-file');
            upload.querySelector('.file-name').textContent = 'Pilih file...';
            upload.querySelector('.file-size').textContent = '';
            upload.querySelector('.file-preview').innerHTML = '';
        });
        
        // Reset form groups
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            group.classList.remove('has-value', 'focused');
        });
    }, 2000);
}

// ========== EXPORT ==========
// Make functions available globally
window.Forms = {
    initFormValidation,
    initContactForm,
    initNewsletterForm,
    initFileUploads,
    initPasswordToggle,
    initFormAnimations,
    showFormMessage,
    submitForm
};

// Initialize forms on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('form[data-validate]')) initFormValidation();
    if (document.getElementById('contactForm')) initContactForm();
    if (document.querySelector('form[data-newsletter]')) initNewsletterForm();
    if (document.querySelector('input[type="file"]')) initFileUploads();
    if (document.querySelector('input[type="password"]')) initPasswordToggle();
    if (document.querySelector('.form-group')) initFormAnimations();
});