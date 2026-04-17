// Modal Toggle Logic
        function toggleModal(id) {
            const modal = document.getElementById(id);
            if (!modal) return;
            const overlay = modal.querySelector('.bg-black\\/60') || modal.children[0];
            const content = modal.querySelector('.modal-content');

            if (modal.classList.contains('hidden')) {
                modal.classList.remove('hidden');
                // Force reflow
                void modal.offsetWidth;
                overlay.classList.remove('opacity-0');
                content.classList.remove('scale-95', 'opacity-0');
            } else {
                overlay.classList.add('opacity-0');
                content.classList.add('scale-95', 'opacity-0');
                setTimeout(() => {
                    modal.classList.add('hidden');
                }, 300);
            }
        }

        // Mobile Menu Toggle Logic
        document.addEventListener("DOMContentLoaded", () => {
            const menuBtn = document.getElementById("mobile-menu-btn");
            const mobileMenu = document.getElementById("mobile-menu");

            let menuOpen = false;
            menuBtn.addEventListener("click", () => {
                menuOpen = !menuOpen;
                if (menuOpen) {
                    // Change icon to close
                    menuBtn.querySelector("span").textContent = "close";
                    // Show drawer
                    mobileMenu.classList.remove("hidden");
                    mobileMenu.classList.add("flex");

                    // Trigger animation after next frame to ensure display:flex applied
                    requestAnimationFrame(() => {
                        mobileMenu.classList.remove("-translate-y-4", "opacity-0");
                        mobileMenu.classList.add("translate-y-0", "opacity-100");
                    });
                } else {
                    // Change icon back to menu
                    menuBtn.querySelector("span").textContent = "menu";
                    // Hide drawer with animation
                    mobileMenu.classList.add("-translate-y-4", "opacity-0");
                    mobileMenu.classList.remove("translate-y-0", "opacity-100");

                    // Wait for transition before display:none
                    setTimeout(() => {
                        mobileMenu.classList.add("hidden");
                        mobileMenu.classList.remove("flex");
                    }, 300);
                }
            });
        });
        // Single Page Action: Tab Switcher
        function switchTab(tabId) {
            const roster = document.getElementById('roster');
            const events = document.getElementById('events');
            
            const btnDeskRoster = document.getElementById('tab-desktop-roster');
            const btnDeskEvents = document.getElementById('tab-desktop-events');
            const btnMobRoster = document.getElementById('tab-mobile-roster');
            const btnMobEvents = document.getElementById('tab-mobile-events');

            if(tabId === 'roster') {
                roster.classList.remove('hidden');
                events.classList.add('hidden');
                
                // Desktop styling
                btnDeskRoster.classList.add('text-primary', 'border-b-2', 'border-primary');
                btnDeskRoster.classList.remove('text-on-surface/70', 'border-transparent');
                
                btnDeskEvents.classList.add('text-on-surface/70', 'border-transparent');
                btnDeskEvents.classList.remove('text-primary', 'border-b-2', 'border-primary');

                // Mobile styling
                btnMobRoster.classList.add('text-primary', 'border-l-2', 'border-primary', 'pl-3');
                btnMobRoster.classList.remove('text-on-surface/70', 'border-transparent', 'pl-0');

                btnMobEvents.classList.add('text-on-surface/70', 'border-transparent', 'pl-0');
                btnMobEvents.classList.remove('text-primary', 'border-l-2', 'border-primary', 'pl-3');
                
            } else if(tabId === 'events') {
                events.classList.remove('hidden');
                roster.classList.add('hidden');

                // Desktop styling
                btnDeskEvents.classList.add('text-primary', 'border-b-2', 'border-primary');
                btnDeskEvents.classList.remove('text-on-surface/70', 'border-transparent');
                
                btnDeskRoster.classList.add('text-on-surface/70', 'border-transparent');
                btnDeskRoster.classList.remove('text-primary', 'border-b-2', 'border-primary');

                // Mobile styling
                btnMobEvents.classList.add('text-primary', 'border-l-2', 'border-primary', 'pl-3');
                btnMobEvents.classList.remove('text-on-surface/70', 'border-transparent', 'pl-0');

                btnMobRoster.classList.add('text-on-surface/70', 'border-transparent', 'pl-0');
                btnMobRoster.classList.remove('text-primary', 'border-l-2', 'border-primary', 'pl-3');
            }
        }

        // Bday Grid Generation & Logic
        const bdays = [
            { id: 1, name: "Hansitha gamindu", dob: "2001-10-18", position: "Cama", img: "images/Hansitha gamindu(cama).jpg" },
            { id: 2, name: "Hashan Madhawa", dob: "2003-09-20", position: "Reta", img: "images/Hasahan Madhawa(Reta).jpg" },
            { id: 3, name: "Lathika Nipun", dob: "2003-05-02", position: "Jeda", img: "images/Lathika Nipun (jeda).jpg" },
            { id: 4, name: "Nisala Cooray", dob: "2003-03-27", position: "Beru", img: "images/Nisala Cooray(beru).jpg" },
            { id: 5, name: "Oshada Anuhas", dob: "2003-03-23", position: "Era", img: "images/Oshada Anuhas(Era).jpg" },
            { id: 6, name: "Sasmitha sudusinghe", dob: "2003-06-17", position: "Nura", img: "images/Sasmitha sudusinghe(nura).jpg" },
            { id: 7, name: "Sithila Gayashan", dob: "2001-03-21", position: "Neliya", img: "images/Sithila Gayashan (neliya).jpg" },
            { id: 8, name: "Tharindu Danushka", dob: "2002-04-03", position: "Luka", img: "images/Tharindu Danushka(luka).jpg" },
            { id: 9, name: "Thilina Dhananjaya", dob: "2001-12-20", position: "Baka", img: "images/Thilina Dhananjaya(Baka).jpg" }
        ];

        function calculateAge(dobStr) {
            const dob = new Date(dobStr);
            const currentYear = new Date().getFullYear();
            return currentYear - dob.getFullYear();
        }

        function renderBirthdayGrid() {
            const grid = document.getElementById('birthdays-grid');
            if(!grid) return;
            grid.innerHTML = '';
            
            bdays.forEach(member => {
                const dateObj = new Date(member.dob);
                const monthName = dateObj.toLocaleString('en-US', { month: 'short' });
                const dayStr = String(dateObj.getDate()).padStart(2, '0');
                
                const card = document.createElement('article');
                card.className = "member-card bg-surface-container-low rounded-2xl p-6 ambient-shadow group flex flex-col justify-center items-center transition-transform hover:-translate-y-2 cursor-pointer";
                
                card.onclick = () => openBdayModal(member);

                card.innerHTML = `
                    <div class="relative w-full flex justify-between items-start mb-4">
                        <span class="label-md text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20 capitalize h-fit">${member.position}</span>
                        <div class="bg-surface-container-highest px-3 py-2 rounded-xl text-center border border-outline-variant/30 shadow-inner group-hover:border-primary/50 transition-colors">
                            <div class="text-xs font-bold text-primary uppercase">${monthName}</div>
                            <div class="text-xl font-headline text-on-surface">${dayStr}</div>
                        </div>
                    </div>
                    <div class="w-20 h-20 rounded-full border-2 border-outline-variant/50 group-hover:border-primary/50 transition-all duration-300 shadow-[0_0_15px_rgba(75,226,119,0.1)] mb-4 overflow-hidden group-hover:scale-110 relative">
                        <img src="${member.img}" alt="Profile of ${member.name}" class="w-full h-full object-cover">
                        <div class="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <h3 class="font-headline text-lg text-on-surface capitalize text-center mb-2 transition-transform duration-300 group-hover:-translate-y-1">${member.name}</h3>
                    <p class="text-[9px] sm:text-[10px] font-['Space_Grotesk'] uppercase font-bold tracking-[0.25em] text-primary/40 group-hover:text-primary/90 transition-all duration-300 drop-shadow-[0_0_8px_rgba(75,226,119,0.1)] group-hover:drop-shadow-[0_0_12px_rgba(75,226,119,0.8)] opacity-70 group-hover:opacity-100 flex items-center justify-center m-0 group-hover:-translate-y-1">
                        Click to view
                    </p>
                `;
                grid.appendChild(card);
            });
        }

        function openBdayModal(member) {
            document.getElementById('bday-modal-name').textContent = member.name;
            const age = calculateAge(member.dob);
            document.getElementById('bday-modal-age').textContent = `Turns ${age} years old`;

            generateMiniCalendar(member.dob);
            
            // Wait slightly for modal to render calendar before animating toggle
            setTimeout(() => {
                 toggleModal('bday-modal');
            }, 10);
        }

        function generateMiniCalendar(dobStr) {
            const dob = new Date(dobStr);
            const grid = document.getElementById('bday-modal-grid');
            if(!grid) return;
            grid.innerHTML = '';

            const mName = dob.toLocaleString('en-US', { month: 'long' });
            document.getElementById('bday-modal-month').textContent = `${mName}`;

            const year = dob.getFullYear();
            const month = dob.getMonth();
            const targetDay = dob.getDate();

            const firstDate = new Date(year, month, 1);
            const startingDay = firstDate.getDay(); 
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            for(let i = 0; i < startingDay; i++) {
                grid.innerHTML += '<div></div>';
            }

            for(let i = 1; i <= daysInMonth; i++) {
                if (i === targetDay) {
                    grid.innerHTML += `<div class="w-8 h-8 mx-auto flex items-center justify-center rounded-full bg-primary text-on-primary font-bold shadow-[0_0_8px_rgba(75,226,119,0.8)] animate-pulse relative z-10 scale-110">${i}</div>`;
                } else {
                    grid.innerHTML += `<div class="w-8 h-8 mx-auto flex items-center justify-center text-sm text-on-surface/80 hover:bg-surface-container-highest rounded-full transition-colors cursor-default">${i}</div>`;
                }
            }
        }

        document.addEventListener("DOMContentLoaded", () => {
            renderBirthdayGrid();

            // Auto-trigger House Rules modal whenever the site loads
            setTimeout(() => {
                toggleModal('rules-modal');
            }, 800);
        });