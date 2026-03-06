// --- EngiCore Dynamic Engine ---

const mainContent = document.getElementById('main-content');
const navLinks = document.querySelectorAll('.sidebar li');
const searchInput = document.getElementById('global-search');

// 1. Render Home Dashboard
function renderHome() {
    mainContent.innerHTML = `
        <div class="page active">
            <h1 style="color: #2c3e50; margin-bottom: 20px; border-bottom: 2px solid #bdc3c7; padding-bottom: 10px;">
                Welcome to EngiCore <span style="background: #1f6feb; color: white; font-size: 0.9rem; padding: 3px 8px; border-radius: 5px; vertical-align: middle;">Advanced</span>
            </h1>
            <p style="margin-bottom: 30px; font-size: 1.1rem; color: #34495e;">Select a subject from the sidebar or use the search bar to find formulas, theory, and live solvers.</p>
            <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                <div onclick="loadSubject('pee')" style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); cursor: pointer; font-size: 1.2rem; font-weight: bold; color: #2980b9; width: 220px; text-align: center; transition: 0.3s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">⚡ Electrical Engg</div>
                <div onclick="loadSubject('ebt')" style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); cursor: pointer; font-size: 1.2rem; font-weight: bold; color: #27ae60; width: 220px; text-align: center; transition: 0.3s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">🔋 Battery Tech</div>
                <div onclick="loadSubject('dcd')" style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); cursor: pointer; font-size: 1.2rem; font-weight: bold; color: #8e44ad; width: 220px; text-align: center; transition: 0.3s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">💻 Digital Circuits</div>
                <div onclick="loadSubject('math')" style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); cursor: pointer; font-size: 1.2rem; font-weight: bold; color: #e67e22; width: 220px; text-align: center; transition: 0.3s;" onmouseover="this.style.transform='translateY(-5px)'" onmouseout="this.style.transform='translateY(0)'">📐 Applied Math</div>
            </div>
        </div>
    `;
}

// 2. Generate HTML for a specific Topic and its Calculators
function renderTopicHTML(topic) {
    let html = `
        <div style="background: white; padding: 25px; border-radius: 8px; margin-bottom: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
            <h3 style="color: #e74c3c; margin-bottom: 15px; font-size: 1.3rem;">${topic.heading}</h3>
            <p style="margin-bottom: 15px; font-size: 1.05rem; line-height: 1.6; color: #333;">${topic.detail}</p>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 15px; font-size: 1.1rem;">
                <strong style="color: #2c3e50;">Formulas:</strong><br><br>${topic.formula}
            </div>
    `;

    // Generate Dynamic Calculators if they exist in the JSON
    if (topic.calculators && topic.calculators.length > 0) {
        topic.calculators.forEach(calc => {
            html += `<div style="margin-top: 20px; background: #fdfefe; border: 1px solid #dcdde1; padding: 20px; border-radius: 8px; border-left: 5px solid #3498db;">
                        <h4 style="margin-bottom: 15px; color: #2980b9; font-size: 1.1rem;"><i class="fas fa-calculator"></i> ${calc.name}</h4>
                        <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 15px;">`;
            
            calc.inputs.forEach(inp => {
                html += `<input type="number" id="${calc.calcId}_${inp.id}" placeholder="${inp.placeholder}" title="${inp.label}" style="padding: 10px; border: 1px solid #bdc3c7; border-radius: 5px; flex: 1; min-width: 150px; font-size: 1rem; outline: none;">`;
            });

            html += `   </div>
                        <button onclick="runCalculator('${calc.calcId}')" style="background: #3498db; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 1rem; transition: 0.2s;" onmouseover="this.style.background='#2980b9'" onmouseout="this.style.background='#3498db'">Calculate Result</button>
                        <div id="res_${calc.calcId}" style="margin-top: 15px; font-size: 1.2rem; font-weight: bold; color: #2c3e50; background: #ecf0f1; padding: 10px; border-radius: 5px; display: inline-block; min-width: 200px;">Result: --</div>
                    </div>`;
        });
    }

    html += `</div>`;
    return html;
}

// 3. Load a specific Subject Page
function loadSubject(subjectId) {
    // Update active state on sidebar
    navLinks.forEach(link => link.classList.remove('active'));
    let activeLink = document.querySelector(`[data-target="${subjectId}"]`);
    if(activeLink) activeLink.classList.add('active');

    const data = engiData[subjectId];
    
    if (!data) {
        mainContent.innerHTML = `<div class="page active"><h2>Subject data not found! Please check data.js</h2></div>`;
        return;
    }

    let htmlContent = `
        <div class="page active">
            <h1 style="color: #2c3e50; margin-bottom: 10px; border-bottom: 2px solid #bdc3c7; padding-bottom: 10px;">${data.title}</h1>
            <p style="margin-bottom: 25px; font-size: 1.1rem; color: #7f8c8d;">${data.description}</p>
    `;

    // Generate topics
    data.topics.forEach(topic => {
        htmlContent += renderTopicHTML(topic);
    });

    htmlContent += `</div>`;
    mainContent.innerHTML = htmlContent;

    // Trigger MathJax to render LaTeX equations
    if (window.MathJax) {
        MathJax.typesetPromise();
    }
}

// 4. The Universal Calculator Execution Engine
window.runCalculator = function(calcId) {
    let targetCalc = null;
    
    // Search for the specific calculator logic in the database
    for (let subj in engiData) {
        engiData[subj].topics.forEach(t => {
            if (t.calculators) {
                let found = t.calculators.find(c => c.calcId === calcId);
                if (found) targetCalc = found;
            }
        });
    }

    if (!targetCalc) return;

    let vals = {};
    let allFilled = true;
    
    // Fetch user input values
    targetCalc.inputs.forEach(inp => {
        let el = document.getElementById(`${calcId}_${inp.id}`);
        let val = parseFloat(el.value);
        if (isNaN(val)) allFilled = false;
        vals[inp.id] = val;
    });

    const resultEl = document.getElementById(`res_${calcId}`);
    if (!allFilled) {
        resultEl.innerHTML = "<span style='color: #e74c3c;'>Please enter valid numbers in all fields.</span>";
        return;
    }

    // Execute the string-based math logic dynamically
    try {
        let mathLogic = new Function('vals', targetCalc.logic);
        let finalAnswer = mathLogic(vals);
        resultEl.innerHTML = `Result: <span style='color: #27ae60;'>${finalAnswer}</span>`;
    } catch (err) {
        resultEl.innerHTML = "<span style='color: #e74c3c;'>Calculation Error! Check logic in data.js</span>";
        console.error(err);
    }
}

// 5. Global Search Engine Logic
searchInput.addEventListener('input', (e) => {
    let query = e.target.value.toLowerCase().trim();
    
    // Remove active class from all sidebar links when searching
    navLinks.forEach(link => link.classList.remove('active'));

    if(query.length === 0) {
        renderHome();
        let homeLink = document.querySelector(`[data-target="home"]`);
        if(homeLink) homeLink.classList.add('active');
        return;
    }

    let resultsHTML = `
        <div class="page active">
            <h1 style="color: #2c3e50; border-bottom: 2px solid #bdc3c7; padding-bottom: 10px;">
                🔍 Search Results for: <span style="color: #3498db;">"${query}"</span>
            </h1>
            <br>
    `;
    
    let foundSomething = false;

    for (let subjKey in engiData) {
        let subject = engiData[subjKey];
        subject.topics.forEach(topic => {
            let textToSearch = (topic.heading + " " + topic.detail + " " + (topic.tags ? topic.tags.join(" ") : "")).toLowerCase();
            
            if (textToSearch.includes(query)) {
                foundSomething = true;
                resultsHTML += renderTopicHTML(topic);
            }
        });
    }

    if (!foundSomething) {
        resultsHTML += `<p style="color: #7f8c8d; font-size: 1.2rem; text-align: center; margin-top: 50px;">No formulas or calculators found for your query. Try searching for "power", "battery", or specific terms.</p>`;
    }

    resultsHTML += `</div>`;
    mainContent.innerHTML = resultsHTML;

    if (window.MathJax) {
        MathJax.typesetPromise();
    }
});

// 6. Navigation Click Handlers
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Clear search bar when navigating via sidebar
        searchInput.value = ''; 
        const target = link.getAttribute('data-target');
        if (target === 'home') {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            renderHome();
        } else {
            loadSubject(target);
        }
    });
});

// Initialize App
renderHome();