document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. Header Scroll & Sticky CTA Effect
       ========================================== */
    const header = document.querySelector('.header');
    const stickyBottomCta = document.getElementById('stickyBottomCta');
    
    window.addEventListener('scroll', () => {
        // Header scroll class
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Sticky Bottom Mobile CTA show/hide
        if (stickyBottomCta) {
            if (window.scrollY > 500) {
                stickyBottomCta.classList.add('active');
            } else {
                stickyBottomCta.classList.remove('active');
            }
        }
    });

    /* ==========================================
       2. Mobile Navigation Drawer
       ========================================== */
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMobileNav = () => {
        mobileMenuToggle.classList.toggle('active');
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    };

    mobileMenuToggle.addEventListener('click', toggleMobileNav);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileNav.classList.contains('active')) {
                toggleMobileNav();
            }
        });
    });

    /* ==========================================
       3. Dynamic UI Fluctuations & Simulations
       ========================================== */
    // Active writers counter fluctuation
    const activeWritersText = document.getElementById('activeWritersText');
    let baseWriters = 1420;

    setInterval(() => {
        const variance = Math.floor(Math.random() * 21) - 10; // -10 to +10 change
        const currentWriters = baseWriters + variance;
        if (activeWritersText) {
            activeWritersText.textContent = `${currentWriters.toLocaleString()}+ WRITERS ACTIVE NOW`;
        }
    }, 5000);

    // Slots warning counter dynamic decline
    const slotsBadgeText = document.querySelector('.slots-warning-badge span:not(.pulse-warn-dot)');
    let currentSlots = 17;

    setInterval(() => {
        if (slotsBadgeText && currentSlots > 3) {
            const drop = Math.random() > 0.3;
            if (drop) {
                currentSlots -= Math.floor(Math.random() * 2) + 1;
            } else {
                currentSlots += 1;
            }
            if (currentSlots < 3) currentSlots = 3;
            if (currentSlots > 19) currentSlots = 19;
            slotsBadgeText.innerHTML = `ONLY <strong>${currentSlots}</strong> REGISTRATION SLOTS LEFT TODAY`;
        }
    }, 8000);

    // Floating Payout Amount Rotation
    const payoutAmount = document.getElementById('payoutAmount');
    const floatingPayout = document.getElementById('floatingPayout');
    const samplePayouts = [
        '₹22,500', '₹14,200', '₹9,800', '₹31,450', '₹18,600', '₹6,400', '₹27,100'
    ];
    let payoutIndex = 0;

    setInterval(() => {
        if (floatingPayout && payoutAmount) {
            // Apply quick fade/scale out animation
            floatingPayout.style.transform = 'scale(0.85)';
            floatingPayout.style.opacity = '0';
            
            setTimeout(() => {
                payoutIndex = (payoutIndex + 1) % samplePayouts.length;
                payoutAmount.textContent = samplePayouts[payoutIndex];
                
                // Scale back in
                floatingPayout.style.transform = 'scale(1)';
                floatingPayout.style.opacity = '1';
            }, 300);
        }
    }, 4500);

    /* ==========================================
       4. FAQ Accordion Toggle
       ========================================== */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ==========================================
       5. Interactive Simulator
       ========================================== */
    // Tab Selectors
    const btnPdfTab = document.getElementById('btnPdfTab');
    const btnResumeTab = document.getElementById('btnResumeTab');
    const pdfDemoScreen = document.getElementById('pdfDemoScreen');
    const resumeDemoScreen = document.getElementById('resumeDemoScreen');

    // Simulator Switch triggers from job card links
    const selectPdfDemo = document.querySelector('.select-pdf-demo');
    const selectResumeDemo = document.querySelector('.select-resume-demo');

    const showPdfDemo = () => {
        btnPdfTab.classList.add('active');
        btnResumeTab.classList.remove('active');
        pdfDemoScreen.classList.add('active');
        resumeDemoScreen.classList.remove('active');
    };

    const showResumeDemo = () => {
        btnResumeTab.classList.add('active');
        btnPdfTab.classList.remove('active');
        resumeDemoScreen.classList.add('active');
        pdfDemoScreen.classList.remove('active');
    };

    btnPdfTab.addEventListener('click', showPdfDemo);
    btnResumeTab.addEventListener('click', showResumeDemo);
    
    if (selectPdfDemo) {
        selectPdfDemo.addEventListener('click', (e) => {
            e.preventDefault();
            showPdfDemo();
            document.getElementById('simulator').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (selectResumeDemo) {
        selectResumeDemo.addEventListener('click', (e) => {
            e.preventDefault();
            showResumeDemo();
            document.getElementById('simulator').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // --- PDF Demo Verification Logic ---
    const pdfInvoiceNum = document.getElementById('pdfInvoiceNum');
    const pdfClientName = document.getElementById('pdfClientName');
    const pdfAmount = document.getElementById('pdfAmount');
    const btnSubmitPdfDemo = document.getElementById('btnSubmitPdfDemo');
    const simSuccessOverlay = document.getElementById('simSuccessOverlay');
    const btnResetSimulator = document.getElementById('btnResetSimulator');

    // Real-time error validation styling
    const validatePdfField = (input, keyword, errorSpan) => {
        const value = input.value.trim().toLowerCase();
        const goal = keyword.toLowerCase();
        
        if (value.includes(goal)) {
            input.style.borderColor = '#22c55e';
            errorSpan.textContent = '✓ Correct';
            errorSpan.className = 'field-ok-msg';
            return true;
        } else {
            input.style.borderColor = 'rgba(248, 113, 113, 0.4)';
            if (goal === 'inv-2026-991') {
                errorSpan.textContent = 'Missing last digit \'1\'';
            } else {
                errorSpan.textContent = 'Missing last name \'Sharma\'';
            }
            errorSpan.className = 'field-error-msg';
            return false;
        }
    };

    if (pdfInvoiceNum) {
        pdfInvoiceNum.addEventListener('input', () => {
            const errorSpan = pdfInvoiceNum.nextElementSibling;
            validatePdfField(pdfInvoiceNum, 'INV-2026-991', errorSpan);
        });
    }

    if (pdfClientName) {
        pdfClientName.addEventListener('input', () => {
            const errorSpan = pdfClientName.nextElementSibling;
            validatePdfField(pdfClientName, 'Rohit Kumar Sharma', errorSpan);
        });
    }

    if (btnSubmitPdfDemo) {
        btnSubmitPdfDemo.addEventListener('click', () => {
            const val1 = pdfInvoiceNum.value.trim();
            const val2 = pdfClientName.value.trim();
            const val3 = pdfAmount.value.trim();

            const isInvOk = val1.toLowerCase().replace(/\s/g, '') === 'inv-2026-991';
            const isNameOk = val2.toLowerCase().replace(/\s/g, '') === 'rohitkumarsharma';
            const isAmountOk = val3 === '24500' || val3.replace(/,/g, '') === '24500';

            if (isInvOk && isNameOk && isAmountOk) {
                triggerSuccess(20.00);
            } else {
                // Apply bounce animation
                btnSubmitPdfDemo.style.animation = 'none';
                setTimeout(() => {
                    btnSubmitPdfDemo.style.animation = 'bounce 0.5s ease-in-out';
                }, 10);
                
                if (!isInvOk) {
                    pdfInvoiceNum.style.borderColor = '#ef4444';
                    pdfInvoiceNum.nextElementSibling.textContent = 'Correction Required: must match INV-2026-991';
                    pdfInvoiceNum.nextElementSibling.className = 'field-error-msg';
                }
                if (!isNameOk) {
                    pdfClientName.style.borderColor = '#ef4444';
                    pdfClientName.nextElementSibling.textContent = 'Correction Required: must match Rohit Kumar Sharma';
                    pdfClientName.nextElementSibling.className = 'field-error-msg';
                }
            }
        });
    }

    // --- Resume Demo Logic ---
    const resName = document.getElementById('resName');
    const resEmail = document.getElementById('resEmail');
    const resSkills = document.getElementById('resSkills');
    const btnCopyResumeData = document.getElementById('btnCopyResumeData');
    const btnSubmitResumeDemo = document.getElementById('btnSubmitResumeDemo');

    // Auto-fill button click
    if (btnCopyResumeData) {
        btnCopyResumeData.addEventListener('click', () => {
            resName.value = 'Amit Verma';
            resEmail.value = 'amit.verma@example.com';
            resSkills.value = 'HTML, CSS, JavaScript, SQL';
            
            // Highlight inputs briefly with a gold border
            [resName, resEmail, resSkills].forEach(input => {
                input.style.borderColor = 'var(--color-primary)';
                input.style.boxShadow = '0 0 10px rgba(234, 179, 8, 0.2)';
                setTimeout(() => {
                    input.style.borderColor = 'var(--border-color)';
                    input.style.boxShadow = 'none';
                }, 1000);
            });
        });
    }

    if (btnSubmitResumeDemo) {
        btnSubmitResumeDemo.addEventListener('click', () => {
            const nameVal = resName.value.trim();
            const emailVal = resEmail.value.trim();
            const skillsVal = resSkills.value.trim();

            if (nameVal && emailVal && skillsVal) {
                triggerSuccess(25.00);
            } else {
                btnSubmitResumeDemo.style.animation = 'none';
                setTimeout(() => {
                    btnSubmitResumeDemo.style.animation = 'bounce 0.5s ease-in-out';
                }, 10);
                
                // Highlight empty fields
                if (!nameVal) resName.style.borderColor = '#ef4444';
                if (!emailVal) resEmail.style.borderColor = '#ef4444';
                if (!skillsVal) resSkills.style.borderColor = '#ef4444';
            }
        });
    }

    // Input clears error styling on type
    [resName, resEmail, resSkills].forEach(input => {
        if (input) {
            input.addEventListener('input', () => {
                if (input.value.trim()) {
                    input.style.borderColor = 'var(--border-color)';
                }
            });
        }
    });

    // Success State Trigger
    const triggerSuccess = (amount) => {
        const earningsAlert = simSuccessOverlay.querySelector('.success-earnings-alert');
        if (earningsAlert) {
            earningsAlert.innerHTML = `You earned <strong class="glow-text-yellow">+₹${amount.toFixed(2)}</strong> wallet credit preview.`;
        }
        if (simSuccessOverlay) {
            simSuccessOverlay.classList.add('active');
        }
    };

    // Reset overlay
    if (btnResetSimulator) {
        btnResetSimulator.addEventListener('click', () => {
            // Reset PDF forms
            if (pdfInvoiceNum) {
                pdfInvoiceNum.value = 'INV-2026-99';
                pdfInvoiceNum.style.borderColor = 'var(--border-color)';
                const pdfInvError = pdfInvoiceNum.nextElementSibling;
                pdfInvError.textContent = 'Missing last digit \'1\'';
                pdfInvError.className = 'field-error-msg';
            }

            if (pdfClientName) {
                pdfClientName.value = 'Rohit Kumar';
                pdfClientName.style.borderColor = 'var(--border-color)';
                const pdfNameError = pdfClientName.nextElementSibling;
                pdfNameError.textContent = 'Missing last name \'Sharma\'';
                pdfNameError.className = 'field-error-msg';
            }

            // Reset Resume forms
            if (resName) {
                resName.value = '';
                resName.style.borderColor = 'var(--border-color)';
            }
            if (resEmail) {
                resEmail.value = '';
                resEmail.style.borderColor = 'var(--border-color)';
            }
            if (resSkills) {
                resSkills.value = '';
                resSkills.style.borderColor = 'var(--border-color)';
            }

            if (simSuccessOverlay) {
                simSuccessOverlay.classList.remove('active');
            }
        });
    }

    /* ==========================================
       6. Income Calculator Logic
       ========================================== */
    const calcPdfTab = document.getElementById('calcPdfTab');
    const calcResumeTab = document.getElementById('calcResumeTab');
    const calcHours = document.getElementById('calcHours');
    const calcHoursValue = document.getElementById('calcHoursValue');
    const calcDailyEarnings = document.getElementById('calcDailyEarnings');
    const calcMonthlyEarnings = document.getElementById('calcMonthlyEarnings');

    let currentHourlyRate = 500; // Default PDF rate

    const updateCalculator = () => {
        const hours = parseInt(calcHours.value, 10);
        calcHoursValue.textContent = `${hours} Hour${hours > 1 ? 's' : ''}`;
        
        const daily = hours * currentHourlyRate;
        const monthly = daily * 30;

        calcDailyEarnings.textContent = `₹${daily.toLocaleString('en-IN')}`;
        calcMonthlyEarnings.textContent = `₹${monthly.toLocaleString('en-IN')}`;
    };

    if (calcPdfTab && calcResumeTab && calcHours) {
        calcPdfTab.addEventListener('click', () => {
            calcPdfTab.classList.add('active');
            calcResumeTab.classList.remove('active');
            currentHourlyRate = 500;
            updateCalculator();
        });

        calcResumeTab.addEventListener('click', () => {
            calcResumeTab.classList.add('active');
            calcPdfTab.classList.remove('active');
            currentHourlyRate = 650;
            updateCalculator();
        });

        calcHours.addEventListener('input', updateCalculator);
        updateCalculator();
    }

    /* ==========================================
       7. Real-Time Withdrawal Ticker
       ========================================== */
    const payoutTicker = document.getElementById('payoutTicker');
    const tickerUser = document.getElementById('tickerUser');
    const tickerProject = document.getElementById('tickerProject');

    const tickerDatabase = [
        { name: 'Amit J.', project: 'joined Project 01' },
        { name: 'Rahul S.', project: 'completed Project 02' },
        { name: 'Priya N.', project: 'completed Project 01' },
        { name: 'Anjali G.', project: 'completed Project 02' },
        { name: 'Sneha V.', project: 'completed Project 03' },
        { name: 'Vikram S.', project: 'completed Project 02' },
        { name: 'Amit P.', project: 'completed Project 01' }
    ];
    
    let tickerIndex = 0;

    const showNextTicker = () => {
        if (!payoutTicker) return;

        // Hide banner first
        payoutTicker.classList.remove('active');

        setTimeout(() => {
            // Update content
            const data = tickerDatabase[tickerIndex];
            tickerUser.textContent = data.name;
            tickerProject.textContent = data.project;

            // Show banner
            payoutTicker.classList.add('active');

            // Set index for next run
            tickerIndex = (tickerIndex + 1) % tickerDatabase.length;
        }, 600);
    };

    // Start rotation sequence
    if (payoutTicker) {
        setTimeout(showNextTicker, 3000); // initial show
        setInterval(showNextTicker, 10000); // rotate every 10 seconds
    }

    /* ==========================================
       8. Secure Download Verification Modal
       ========================================== */
    const securityModal = document.getElementById('securityModal');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const downloadProgressBar = document.getElementById('downloadProgressBar');
    const downloadProgressPercent = document.getElementById('downloadProgressPercent');
    const modalInstructions = document.getElementById('modalInstructions');
    const securityCheckItems = document.querySelectorAll('.security-check-item');

    let downloadTriggered = false;

    const triggerSecureDownload = () => {
        if (!securityModal) return;
        
        // Show modal and reset fields
        securityModal.classList.add('active');
        downloadProgressBar.style.width = '0%';
        downloadProgressPercent.textContent = '0% Completed';
        modalInstructions.style.display = 'none';
        downloadTriggered = false;

        // Reset check item icons to white circle
        securityCheckItems.forEach((item, index) => {
            const status = item.querySelector('.check-status');
            if (index === 0) {
                status.className = 'check-status icon-spin';
                status.textContent = '⚙';
            } else {
                status.className = 'check-status';
                status.textContent = '⚪';
            }
        });

        // Step 1: Scan for viruses
        setTimeout(() => {
            const status1 = securityCheckItems[0].querySelector('.check-status');
            status1.className = 'check-status';
            status1.textContent = '✓';
            status1.style.color = 'var(--color-accent)';

            const status2 = securityCheckItems[1].querySelector('.check-status');
            status2.className = 'check-status icon-spin';
            status2.textContent = '⚙';
        }, 1000);

        // Step 2: Verify SSL
        setTimeout(() => {
            const status2 = securityCheckItems[1].querySelector('.check-status');
            status2.className = 'check-status';
            status2.textContent = '✓';
            status2.style.color = 'var(--color-accent)';

            const status3 = securityCheckItems[2].querySelector('.check-status');
            status3.className = 'check-status icon-spin';
            status3.textContent = '⚙';
        }, 2000);

        // Step 3: Secure download mirror
        setTimeout(() => {
            const status3 = securityCheckItems[2].querySelector('.check-status');
            status3.className = 'check-status';
            status3.textContent = '✓';
            status3.style.color = 'var(--color-accent)';
        }, 2800);

        // Animate Progress Bar
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 1.5;
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);
                
                // Show success text
                modalInstructions.style.display = 'block';
                
                // Trigger actual APK file download for real
                if (!downloadTriggered) {
                    downloadTriggered = true;
                    console.log('24hrwork APK download triggered.');
                    
                    const downloadAnchor = document.createElement('a');
                    downloadAnchor.href = 'skill_app_v1.0.2.apk';
                    downloadAnchor.download = '24hrwork_v1.0.2.apk';
                    document.body.appendChild(downloadAnchor);
                    downloadAnchor.click();
                    document.body.removeChild(downloadAnchor);
                }
            }
            downloadProgressBar.style.width = `${progress}%`;
            downloadProgressPercent.textContent = `${Math.floor(progress)}% Completed`;
        }, 40);
    };

    // Close modal handlers
    if (btnCloseModal) {
        btnCloseModal.addEventListener('click', () => {
            securityModal.classList.remove('active');
        });
    }

    if (securityModal) {
        securityModal.addEventListener('click', (e) => {
            if (e.target === securityModal) {
                securityModal.classList.remove('active');
            }
        });
    }

    // Attach trigger to download buttons
    const downloadTriggers = document.querySelectorAll('.download-btn-trigger');
    downloadTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            triggerSecureDownload();
        });
    });
});
