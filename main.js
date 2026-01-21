
        let currentPalette = [];

        function rgbToHex(r, g, b) {
            return "#" + [r, g, b].map(x => {
                const hex = x.toString(16);
                return hex.length === 1 ? "0" + hex : hex;
            }).join("");
        }

        function generateHarmoniousColor(baseHue, variance, saturation, lightness) {
            const hue = (baseHue + variance) % 360;
            return hslToRgb(hue, saturation, lightness);
        }

        function hslToRgb(h, s, l) {
            s /= 100;
            l /= 100;
            const k = n => (n + h / 30) % 12;
            const a = s * Math.min(l, 1 - l);
            const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
            return [
                Math.round(255 * f(0)),
                Math.round(255 * f(8)),
                Math.round(255 * f(4))
            ];
        }

        function generatePalette() {
            const baseHue = Math.floor(Math.random() * 360);
            currentPalette = [];

            
            let rgb = generateHarmoniousColor(baseHue, 0, 65, 50);
            currentPalette.push(rgbToHex(rgb[0], rgb[1], rgb[2]));

           
            rgb = generateHarmoniousColor(baseHue, 180, 60, 55);
            currentPalette.push(rgbToHex(rgb[0], rgb[1], rgb[2]));

            
            rgb = generateHarmoniousColor(baseHue, 30, 70, 60);
            currentPalette.push(rgbToHex(rgb[0], rgb[1], rgb[2]));

            rgb = generateHarmoniousColor(baseHue, 0, 10, 95);
            currentPalette.push(rgbToHex(rgb[0], rgb[1], rgb[2]));

           
            rgb = generateHarmoniousColor(baseHue, 0, 15, 20);
            currentPalette.push(rgbToHex(rgb[0], rgb[1], rgb[2]));

            displayPalette();
        }

        function displayPalette() {
            const paletteEl = document.getElementById('palette');
            paletteEl.innerHTML = '';
            
            const labels = ['Primary', 'Secondary', 'Accent', 'Light', 'Dark'];
            
            currentPalette.forEach((color, index) => {
                const box = document.createElement('div');
                box.className = 'color-box';
                box.style.backgroundColor = color;
                box.onclick = () => copyToClipboard(color);
                
                const info = document.createElement('div');
                info.className = 'color-info';
                info.innerHTML = `<strong>${labels[index]}</strong><br>${color.toUpperCase()}`;
                
                box.appendChild(info);
                paletteEl.appendChild(box);
            });
        }

        function copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                showNotification();
            });
        }

        function showNotification() {
            const notif = document.getElementById('notification');
            notif.classList.add('show');
            setTimeout(() => {
                notif.classList.remove('show');
            }, 2000);
        }

        function exportPalette() {
            let css = ':root {\n';
            const labels = ['primary', 'secondary', 'accent', 'light', 'dark'];
            
            currentPalette.forEach((color, index) => {
                css += `  --color-${labels[index]}: ${color};\n`;
            });
            
            css += '}';
            
            copyToClipboard(css);
        }

        
        generatePalette();