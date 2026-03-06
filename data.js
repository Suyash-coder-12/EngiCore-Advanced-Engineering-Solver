// data.js - Advanced Database with Search Tags & Calculator Logic
const engiData = {
    "pee": {
        title: "Principal of Electrical Engineering",
        description: "Core concepts of electrical circuits, power systems, and electromagnetism.",
        topics: [
            {
                heading: "AC Power & Phasors",
                tags: ["ac", "power", "real power", "reactive power", "voltage", "current", "phasor"],
                detail: "Calculates the real power consumed by an AC circuit using voltage, current, and the power factor.",
                formula: "Real Power: $$P = V_{rms} \\cdot I_{rms} \\cdot \\cos(\\phi)$$",
                calculators: [
                    {
                        calcId: "ac_power_1",
                        name: "⚡ Real Power Calculator",
                        inputs: [
                            { id: "v_rms", label: "Voltage (V)", placeholder: "e.g. 230" },
                            { id: "i_rms", label: "Current (A)", placeholder: "e.g. 5" },
                            { id: "pf", label: "Power Factor", placeholder: "e.g. 0.8" }
                        ],
                        // The math logic as a string. JS will execute this!
                        logic: "return (vals.v_rms * vals.i_rms * vals.pf).toFixed(2) + ' Watts';"
                    }
                ]
            }
        ]
    },
    "ebt": {
        title: "Energy and Battery Technology",
        description: "Study of energy storage systems.",
        topics: [
            {
                heading: "Peukert's Law (Battery Capacity)",
                tags: ["battery", "capacity", "discharge", "time", "peukert", "current"],
                detail: "Calculates the expected discharge time of a battery under a specific load.",
                formula: "Time: $$t = \\frac{C_p}{I^k}$$",
                calculators: [
                    {
                        calcId: "batt_time_1",
                        name: "🔋 Discharge Time Solver",
                        inputs: [
                            { id: "cap", label: "Capacity (Ah)", placeholder: "e.g. 100" },
                            { id: "curr", label: "Discharge Current (A)", placeholder: "e.g. 10" },
                            { id: "k", label: "Peukert Constant (k)", placeholder: "e.g. 1.2" }
                        ],
                        logic: "return (vals.cap / Math.pow(vals.curr, vals.k)).toFixed(2) + ' Hours';"
                    }
                ]
            }
        ]
    }
};  