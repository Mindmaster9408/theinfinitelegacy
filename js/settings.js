// Settings Module - Company details, report templates, and app configuration
import { $, escapeHtml } from './config.js';
import { readStore, writeStore } from './storage.js';

let currentSettings = null;

export async function renderSettings() {
    const store = await readStore();

    // Initialize settings if not exists
    if (!store.appSettings) {
        store.appSettings = {
            company: {
                name: 'The Neuro-Coach Method',
                logo: '',
                primaryColor: '#3b82f6',
                secondaryColor: '#8b5cf6',
                accentColor: '#ec4899'
            },
            reportTemplates: {
                basisReport: {
                    headerText: 'BASIS™ Assessment Report',
                    footerText: '© {year} {companyName}. All rights reserved.',
                    includeCoachName: true,
                    includeDate: true,
                    includePageNumbers: true
                },
                progressReport: {
                    headerText: 'Progress Report',
                    footerText: '© {year} {companyName}. Confidential.',
                    includeCoachName: true,
                    includeDate: true
                }
            }
        };
        await writeStore(store);
    }

    currentSettings = store.appSettings;
    const view = $('#settings-view');
    if (!view) return;

    view.innerHTML = `
        <div class="settings-container">
            <header class="settings-header">
                <h2>⚙️ Settings</h2>
                <p class="settings-subtitle">Configure company details, branding, and report templates</p>
            </header>

            <div class="settings-tabs">
                <button class="tab-btn active" data-tab="company">🏢 Company Details</button>
                <button class="tab-btn" data-tab="reports">📄 Report Templates</button>
                <button class="tab-btn" data-tab="branding">🎨 Branding & Colors</button>
            </div>

            <div class="settings-content">
                <!-- Company Details Tab -->
                <div class="tab-content active" id="company-tab">
                    <h3>Company Information</h3>
                    <p class="tab-description">This information will appear on reports and throughout the app</p>

                    <div class="form-group">
                        <label for="company-name">Company Name *</label>
                        <input
                            type="text"
                            id="company-name"
                            value="${escapeHtml(currentSettings.company.name)}"
                            placeholder="The Neuro-Coach Method"
                        />
                    </div>

                    <div class="form-group">
                        <label for="company-logo">Company Logo</label>
                        <div class="logo-upload-area">
                            ${currentSettings.company.logo ? `
                                <div class="logo-preview">
                                    <img src="${currentSettings.company.logo}" alt="Company Logo" />
                                    <button class="btn-remove-logo" onclick="removeCompanyLogo()">✕ Remove</button>
                                </div>
                            ` : `
                                <div class="logo-placeholder">
                                    <span>📷</span>
                                    <p>No logo uploaded</p>
                                </div>
                            `}
                            <input
                                type="file"
                                id="company-logo"
                                accept="image/*"
                                style="display: none;"
                                onchange="handleLogoUpload(event)"
                            />
                            <button class="btn-upload" onclick="$('#company-logo').click()">
                                📁 Choose Logo File
                            </button>
                            <p class="help-text">Recommended: PNG or SVG, max 2MB, transparent background</p>
                        </div>
                    </div>
                </div>

                <!-- Report Templates Tab -->
                <div class="tab-content" id="reports-tab">
                    <h3>Report Templates</h3>
                    <p class="tab-description">Customize headers, footers, and content for each report type</p>

                    <div class="template-section">
                        <h4>BASIS™ Assessment Report</h4>

                        <div class="form-group">
                            <label for="basis-header">Header Text</label>
                            <input
                                type="text"
                                id="basis-header"
                                value="${escapeHtml(currentSettings.reportTemplates.basisReport.headerText)}"
                                placeholder="BASIS™ Assessment Report"
                            />
                        </div>

                        <div class="form-group">
                            <label for="basis-footer">Footer Text</label>
                            <input
                                type="text"
                                id="basis-footer"
                                value="${escapeHtml(currentSettings.reportTemplates.basisReport.footerText)}"
                                placeholder="© {year} {companyName}"
                            />
                            <p class="help-text">Use {year} for current year, {companyName} for company name, {coachName} for coach name</p>
                        </div>

                        <div class="form-group-inline">
                            <label class="checkbox-label">
                                <input
                                    type="checkbox"
                                    id="basis-include-coach"
                                    ${currentSettings.reportTemplates.basisReport.includeCoachName ? 'checked' : ''}
                                />
                                Include Coach Name
                            </label>

                            <label class="checkbox-label">
                                <input
                                    type="checkbox"
                                    id="basis-include-date"
                                    ${currentSettings.reportTemplates.basisReport.includeDate ? 'checked' : ''}
                                />
                                Include Date
                            </label>

                            <label class="checkbox-label">
                                <input
                                    type="checkbox"
                                    id="basis-include-pages"
                                    ${currentSettings.reportTemplates.basisReport.includePageNumbers ? 'checked' : ''}
                                />
                                Include Page Numbers
                            </label>
                        </div>
                    </div>

                    <div class="template-section">
                        <h4>Progress Report</h4>

                        <div class="form-group">
                            <label for="progress-header">Header Text</label>
                            <input
                                type="text"
                                id="progress-header"
                                value="${escapeHtml(currentSettings.reportTemplates.progressReport.headerText)}"
                                placeholder="Progress Report"
                            />
                        </div>

                        <div class="form-group">
                            <label for="progress-footer">Footer Text</label>
                            <input
                                type="text"
                                id="progress-footer"
                                value="${escapeHtml(currentSettings.reportTemplates.progressReport.footerText)}"
                                placeholder="© {year} {companyName}"
                            />
                        </div>

                        <div class="form-group-inline">
                            <label class="checkbox-label">
                                <input
                                    type="checkbox"
                                    id="progress-include-coach"
                                    ${currentSettings.reportTemplates.progressReport.includeCoachName ? 'checked' : ''}
                                />
                                Include Coach Name
                            </label>

                            <label class="checkbox-label">
                                <input
                                    type="checkbox"
                                    id="progress-include-date"
                                    ${currentSettings.reportTemplates.progressReport.includeDate ? 'checked' : ''}
                                />
                                Include Date
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Branding & Colors Tab -->
                <div class="tab-content" id="branding-tab">
                    <h3>Branding & Color Scheme</h3>
                    <p class="tab-description">Customize colors used in reports and the dashboard</p>

                    <div class="color-picker-group">
                        <div class="color-picker-item">
                            <label for="primary-color">Primary Color (Phase 1)</label>
                            <div class="color-input-wrapper">
                                <input
                                    type="color"
                                    id="primary-color"
                                    value="${currentSettings.company.primaryColor}"
                                />
                                <input
                                    type="text"
                                    id="primary-color-text"
                                    value="${currentSettings.company.primaryColor}"
                                    pattern="^#[0-9A-Fa-f]{6}$"
                                />
                            </div>
                            <div class="color-preview" style="background: ${currentSettings.company.primaryColor};"></div>
                        </div>

                        <div class="color-picker-item">
                            <label for="secondary-color">Secondary Color (Phase 2)</label>
                            <div class="color-input-wrapper">
                                <input
                                    type="color"
                                    id="secondary-color"
                                    value="${currentSettings.company.secondaryColor}"
                                />
                                <input
                                    type="text"
                                    id="secondary-color-text"
                                    value="${currentSettings.company.secondaryColor}"
                                    pattern="^#[0-9A-Fa-f]{6}$"
                                />
                            </div>
                            <div class="color-preview" style="background: ${currentSettings.company.secondaryColor};"></div>
                        </div>

                        <div class="color-picker-item">
                            <label for="accent-color">Accent Color (Phase 3)</label>
                            <div class="color-input-wrapper">
                                <input
                                    type="color"
                                    id="accent-color"
                                    value="${currentSettings.company.accentColor}"
                                />
                                <input
                                    type="text"
                                    id="accent-color-text"
                                    value="${currentSettings.company.accentColor}"
                                    pattern="^#[0-9A-Fa-f]{6}$"
                                />
                            </div>
                            <div class="color-preview" style="background: ${currentSettings.company.accentColor};"></div>
                        </div>
                    </div>

                    <div class="preview-section">
                        <h4>Preview</h4>
                        <div class="phase-preview">
                            <div class="phase-card" style="border-color: ${currentSettings.company.primaryColor};">
                                <div class="phase-dot" style="background: ${currentSettings.company.primaryColor};"></div>
                                <span>Phase 1</span>
                            </div>
                            <div class="phase-card" style="border-color: ${currentSettings.company.secondaryColor};">
                                <div class="phase-dot" style="background: ${currentSettings.company.secondaryColor};"></div>
                                <span>Phase 2</span>
                            </div>
                            <div class="phase-card" style="border-color: ${currentSettings.company.accentColor};">
                                <div class="phase-dot" style="background: ${currentSettings.company.accentColor};"></div>
                                <span>Phase 3</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="settings-actions">
                <button class="btn-save-settings" onclick="saveAllSettings()">
                    💾 Save All Settings
                </button>
                <button class="btn-reset-settings" onclick="resetToDefaults()">
                    🔄 Reset to Defaults
                </button>
            </div>
        </div>
    `;

    attachSettingsListeners();
}

function attachSettingsListeners() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.dataset.tab;

            // Update active states
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            $(`#${tabName}-tab`)?.classList.add('active');
        });
    });

    // Color picker sync
    ['primary', 'secondary', 'accent'].forEach(colorType => {
        const colorPicker = $(`#${colorType}-color`);
        const colorText = $(`#${colorType}-color-text`);

        if (colorPicker && colorText) {
            colorPicker.addEventListener('input', (e) => {
                colorText.value = e.target.value;
                updateColorPreview(colorType, e.target.value);
            });

            colorText.addEventListener('input', (e) => {
                if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                    colorPicker.value = e.target.value;
                    updateColorPreview(colorType, e.target.value);
                }
            });
        }
    });
}

function updateColorPreview(colorType, color) {
    const preview = document.querySelector(`#${colorType}-color`).closest('.color-picker-item').querySelector('.color-preview');
    if (preview) {
        preview.style.background = color;
    }

    // Update phase preview
    const phaseIndex = colorType === 'primary' ? 0 : colorType === 'secondary' ? 1 : 2;
    const phaseCards = document.querySelectorAll('.phase-card');
    if (phaseCards[phaseIndex]) {
        phaseCards[phaseIndex].style.borderColor = color;
        const dot = phaseCards[phaseIndex].querySelector('.phase-dot');
        if (dot) dot.style.background = color;
    }
}

window.handleLogoUpload = function(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
        alert('Logo file is too large. Maximum size is 2MB.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        currentSettings.company.logo = e.target.result;
        renderSettings(); // Re-render to show logo
    };
    reader.readAsDataURL(file);
};

window.removeCompanyLogo = function() {
    currentSettings.company.logo = '';
    renderSettings();
};

window.saveAllSettings = async function() {
    const store = await readStore();

    // Collect all settings
    store.appSettings = {
        company: {
            name: $('#company-name')?.value || 'The Neuro-Coach Method',
            logo: currentSettings.company.logo,
            primaryColor: $('#primary-color')?.value || '#3b82f6',
            secondaryColor: $('#secondary-color')?.value || '#8b5cf6',
            accentColor: $('#accent-color')?.value || '#ec4899'
        },
        reportTemplates: {
            basisReport: {
                headerText: $('#basis-header')?.value || 'BASIS™ Assessment Report',
                footerText: $('#basis-footer')?.value || '© {year} {companyName}',
                includeCoachName: $('#basis-include-coach')?.checked || false,
                includeDate: $('#basis-include-date')?.checked || false,
                includePageNumbers: $('#basis-include-pages')?.checked || false
            },
            progressReport: {
                headerText: $('#progress-header')?.value || 'Progress Report',
                footerText: $('#progress-footer')?.value || '© {year} {companyName}',
                includeCoachName: $('#progress-include-coach')?.checked || false,
                includeDate: $('#progress-include-date')?.checked || false
            }
        }
    };

    await writeStore(store);
    alert('✓ Settings saved successfully!');
};

window.resetToDefaults = function() {
    if (!confirm('Are you sure you want to reset all settings to defaults? This cannot be undone.')) {
        return;
    }

    currentSettings = {
        company: {
            name: 'The Neuro-Coach Method',
            logo: '',
            primaryColor: '#3b82f6',
            secondaryColor: '#8b5cf6',
            accentColor: '#ec4899'
        },
        reportTemplates: {
            basisReport: {
                headerText: 'BASIS™ Assessment Report',
                footerText: '© {year} {companyName}. All rights reserved.',
                includeCoachName: true,
                includeDate: true,
                includePageNumbers: true
            },
            progressReport: {
                headerText: 'Progress Report',
                footerText: '© {year} {companyName}. Confidential.',
                includeCoachName: true,
                includeDate: true
            }
        }
    };

    renderSettings();
    alert('Settings reset to defaults. Click "Save All Settings" to apply.');
};

// Initialize on load
renderSettings();
