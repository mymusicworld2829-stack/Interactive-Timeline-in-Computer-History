const milestones = [
    {
        name: "Abacus",
        year: -2400,
        displayYear: "~2400 BCE",
        image: "abacus.png",
        description: "The abacus is one of the earliest known calculating devices, developed in Mesopotamia and refined in China. It replaced manual finger-counting and tally systems, providing a structured way to represent and manipulate numbers.",
        impact: "The abacus significantly increased calculation speed and accuracy compared to manual methods. It enabled merchants, traders, and scholars to perform arithmetic operations reliably, improving efficiency in trade and recordkeeping. While not a 'computer' in the modern sense, it introduced the core concept of using tools to enhance human computation, laying the foundation for later mechanical devices."
    },
    {
        name: "Mechanical Calculators",
        year: 1600,
        displayYear: "1600s",
        image: "Calc.png",
        description: "Blaise Pascal's Pascaline (1642) automated addition and subtraction, while Gottfried Wilhelm Leibniz's Step Reckoner (1673) extended this to multiplication and division. These devices replaced manual arithmetic with gear-driven mechanisms.",
        impact: "Mechanical calculators reduced human error and made complex arithmetic faster, especially in finance, astronomy, and engineering. By automating calculations, they demonstrated the feasibility of machines performing repetitive tasks more reliably than humans. This concept of mechanical computation paved the way for more sophisticated programmable devices."
    },
    {
        name: "Jacquard Loom",
        year: 1801,
        displayYear: "1801",
        image: "JacquardLoom.jpg",
        description: "Invented by Joseph Marie Jacquard, this loom used punched cards to automatically control weaving patterns. It replaced manual weaving instructions, eliminating the need for direct operator input for each design.",
        impact: "The loom showed how instructions could be stored and executed mechanically, foreshadowing programmable machines. It improved efficiency by enabling complex patterns to be reproduced consistently and at scale, boosting textile productivity. More importantly, its use of punched cards directly influenced later data-processing machines and early computers, establishing a key link between automation and information encoding."
    },
    {
        name: "Analytical Engine",
        year: 1830,
        displayYear: "1830s",
        image: "analytical_engine.jpg",
        description: "Designed by Charles Babbage, this mechanical computer is considered the first general-purpose, programmable computer. It was designed to automate complex, manual calculations and was the conceptual ancestor of the modern computer, incorporating concepts like an ALU and integrated memory.",
        impact: "While never fully built, its design was a theoretical leap in performance. Its use of punched cards for programming would have allowed for automated, sequential operations, eliminating human error and significantly speeding up mathematical tasks that were previously tedious and time-consuming. It was a blueprint for a machine that could perform calculations at a rate impossible for humans."
    },
    {
        name: "Tabulating Machine",
        year: 1890,
        displayYear: "1890s",
        image: "tabulatingMachine.jpg",
        description: "Herman Hollerith's electromechanical tabulating machine read punched cards to process census data. It replaced manual tallying methods, which were too slow for handling large populations.",
        impact: "The machine cut U.S. census data processing from eight years to just one, demonstrating the transformative impact of automation on large-scale data analysis. It proved that machines could handle vast amounts of information more efficiently than humans, influencing the development of data-processing industries. This innovation directly led to the founding of IBM, shaping the trajectory of modern computing."
    },
    {
        name: "Turing Machine Concept",
        year: 1936,
        displayYear: "1936",
        image: "Turing.webp",
        description: "Alan Turing introduced the theoretical 'universal machine' capable of simulating any computation given the proper instructions. It replaced problem-specific mechanical computing ideas with a universal framework for algorithmic computation.",
        impact: "The Turing Machine provided the formal foundation for computer science, proving that a single programmable device could solve any computable problem. This concept removed limitations of task-specific machines, enabling the vision of general-purpose computers. Its impact was theoretical at first, but it shaped the architecture of all modern digital computers and directly influenced the development of stored-program systems."
    },
    {
        name: "ENIAC",
        year: 1945,
        image: "eniac.jpg",
        description: "The Electronic Numerical Integrator and Computer was the first large-scale, electronic, general-purpose digital computer. It was built to calculate artillery firing tables for the U.S. Army and used thousands of vacuum tubes for its logic and computation. It replaced slower electro-mechanical machines.",
        impact: "ENIAC represented a massive jump in speed, capable of performing thousands of calculations per second. This was a monumental improvement over its predecessors; for example, it could solve a ballistics problem in 30 seconds, a task that would have taken a person 20 hours to complete. Its electronic nature, as opposed to mechanical relays, allowed for unprecedented speed and computational power."
    },
    {
        name: "Transistor",
        year: 1947,
        image: "transistor.jpg",
        description: "Invented at Bell Labs, the transistor is a semiconductor device used to amplify or switch electronic signals. It replaced the large, fragile, and power-hungry vacuum tube as the fundamental building block of electronic circuits.",
        impact: "The transistor drastically improved computer performance by reducing size, power consumption, and heat generation. A computer that previously filled a room could be made to fit on a desk. This enabled the miniaturization of components, leading to faster signal transmission and a significant increase in the number of components that could be packed into a machine, thus improving overall processing speed and efficiency."
    },
    {
        name: "Integrated Circuit (IC)",
        year: 1958,
        image: "ic.jpeg",
        description: "Developed independently by Jack Kilby and Robert Noyce, the integrated circuit combined multiple transistors and other components on a single silicon chip. It replaced circuit boards filled with individual components soldered together.",
        impact: "By integrating multiple components onto a single chip, the integrated circuit dramatically reduced the size and cost of electronic devices while boosting performance. It shortened the physical distance between components, allowing electrical signals to travel faster. This enabled the exponential growth predicted by Moore's Law, leading to a rapid increase in processing power and memory capacity."
    },
    {
        name: "Microprocessor",
        year: 1971,
        image: "microprocessor.png",
        description: "The microprocessor integrated CPU functions—control logic, ALU, and registers—onto a single chip for the first time (Intel 4004). It was designed to power a calculator but became the 'brain' for personal computers. It replaced the need for separate chips for the CPU, memory, and I/O.",
        impact: "The microprocessor's invention was a watershed moment, enabling the creation of personal computers. It consolidated the CPU into a single, compact unit, making computers smaller, cheaper, and more accessible. Its design allowed for more efficient instruction execution and paved the way for the development of multi-core processors, which are now standard in most computing devices."
    },
    {
        name: "Graphical User Interface (GUI)",
        year: 1984,
        image: "gui.jpg",
        description: "The Graphical User Interface is a system of interactive visual components such as windows, icons, and menus. It replaced the command-line interface (CLI), which required users to type text commands to interact with the computer.",
        impact: "While not a direct improvement to raw computational speed, the GUI had a profound impact on performance from a user experience perspective. By simplifying interaction, it drastically reduced the time and effort required to perform tasks. This increased user productivity and made computers accessible to a non-technical audience, effectively democratizing computing and accelerating its adoption."
    },
    {
        name: "World Wide Web (WWW)",
        year: 1989,
        image: "www.jpg",
        description: "Invented by Tim Berners-Lee, the World Wide Web is a system of interlinked hypertext documents accessed via the Internet. It replaced more complex and less accessible methods of data transfer, such as FTP and Gopher.",
        impact: "The WWW fundamentally changed how we access and share information. It created a standard protocol for data exchange, allowing for seamless navigation and instant access to a global pool of information. This dramatically improved the performance of data retrieval and communication, making the internet a practical and powerful tool for commerce, research, and social interaction."
    },
    {
        name: "Cloud Computing",
        year: 2000,
        displayYear: "2000s",
        image: "cloud.jpeg",
        description: "Cloud computing is the on-demand delivery of computing services over the Internet. It replaced the need for individuals and organizations to own and maintain their own physical computing infrastructure.",
        impact: "Cloud computing offers scalable and elastic performance. Users can quickly provision vast amounts of computing power or storage on demand, without the long lead times of purchasing and setting up physical hardware. This allows for massive parallel processing and data analysis that would be impossible on a single machine, greatly accelerating scientific and business computations."
    },
    {
        name: "Smartphones",
        year: 2007,
        image: "smartphone.jpg",
        description: "A mobile phone with an integrated operating system that allows for app installation, web browsing, and multi-functional capabilities. The iPhone popularized the modern smartphone as a powerful handheld computer. It replaced single-purpose mobile phones that were primarily used for calls and text messages.",
        impact: "Smartphones brought computing power to everyone's pockets. They enabled constant connectivity and access to real-time information and services. The integration of high-performance processors, GPUs, and fast memory allowed for complex tasks like gaming, video editing, and augmented reality to be performed on a portable device, creating an entirely new category of mobile-first applications."
    },
    {
        name: "Blockchain & Bitcoin",
        year: 2008,
        image: "blackchain.png",
        description: "Bitcoin introduced blockchain, a distributed, cryptographically-secured ledger enabling decentralized trust without a central authority. It replaced centralized trust verification systems for some financial transactions. Blockchains enabled new models for ownership and distributed consensus.",
        impact: "Blockchain redefined performance considerations to include consensus throughput (transactions per second), latency to finality, and resource cost of consensus (e.g., proof-of-work energy usage). While many public blockchains trade raw throughput for decentralization and security, innovations (layer-2, proof-of-stake) have improved transaction rates and reduced latency. The milestone broadened computing performance discussions to encompass economic and energy costs, not just pure speed."
    },
    {
        name: "Deep Learning",
        year: 2010,
        displayYear: "2010s",
        image: "ai2016.jpeg",
        description: "Advances in deep learning, exemplified by systems like AlphaGo, used large neural networks trained on massive datasets to outperform humans in complex tasks. They replaced earlier rule-based and shallow-learning approaches. Deep learning provided adaptable models for vision, language, and decision-making.",
        impact: "Deep learning required and drove the adoption of highly parallel hardware (GPUs) and distributed training frameworks, significantly increasing raw FLOPS and effective throughput for ML workloads. Performance improvements included faster inference via optimized kernels, quantization, and dedicated accelerators (TPUs, NPUs), enabling real-time AI services at scale. Model accuracy improvements translated to practical automation for tasks previously infeasible, changing performance goals to include model latency, throughput, and data pipeline efficiency."
    },
    {
        name: "Generative AI",
        year: 2020,
        displayYear: "2020s",
        image: "generative2022.jpg",
        description: "Generative models (large language models, image synthesis models) produced high-quality text, images, and other media from learned representations. They replaced many manual content-generation workflows and earlier template-based systems. Generative AI democratized content creation and assisted reasoning tasks.",
        impact: "These models placed unprecedented demands on compute and data infrastructure, driving usage of large GPU farms, optimized model parallelism, and specialized inference accelerators to meet latency and throughput goals. Performance metrics shifted to include quality-per-flop and cost-per-inference, prompting quantization and distillation techniques to reduce resource needs. Generative AI also catalyzed new applications that required real-time, high-throughput inference in production environments."
    },
    {
        name: "Quantum Computing",
        year: 2025,
        displayYear: "Present",
        image: "quantum2019.jpg",
        description: "Quantum processors demonstrated specific computations that classical supercomputers could not feasibly perform (Google's Sycamore claim). Quantum machines replace certain classical algorithms with quantum alternatives for specific problem classes. They introduce qubits, entanglement, and superposition as computing primitives.",
        impact: "Quantum hardware showed potential exponential speedups for selected problems (e.g., simulation, optimization) by exploiting superposition and interference, shifting performance metrics toward quantum circuit depth and qubit fidelity. Although near-term devices remain noisy and specialized, the milestone underscored new performance paradigms where classical resources cannot match quantum sampling tasks. It prompted hybrid classical-quantum architectures and investment in error correction and qubit count scaling."
    },
    {
        name: "AI Integration",
        year: 2025,
        displayYear: "Ongoing",
        image: "ai2025.jpg",
        description: "By 2025, AI is widely embedded across devices, edge chips, cloud services, and workflows—augmenting everyday tools and industrial systems. This includes features like smart recommendations, predictive text, and automated customer service bots. It represents the application and mainstream adoption of AI technologies.",
        impact: "AI integration improves the performance and efficiency of countless systems by automating tasks and providing personalized experiences. For example, a search engine with AI integration can provide more relevant results, and a logistics system can optimize delivery routes in real-time. This leads to time savings, resource optimization, and a more intuitive user experience across a wide range of applications."
    }
];

const timeline = document.getElementById('timeline');
const search = document.getElementById('search');
const sort = document.getElementById('sort');
const clearSearchBtn = document.getElementById('clear-search');
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const closeButton = modalContent.querySelector('.close-button');

let currentMilestones = milestones;

function renderCards(list) {
    timeline.innerHTML = '';
    list.forEach((m, index) => {
        const card = document.createElement('article');
        card.className = 'card';
        card.dataset.index = index;
        card.innerHTML = `
            <h2>${m.name}</h2>
            <div class="meta">${m.displayYear || m.year}</div>
        `;
        timeline.appendChild(card);
    });
}

function showModal(milestone) {
    document.getElementById('modal-title').textContent = milestone.name;
    document.getElementById('modal-meta').textContent = milestone.displayYear || milestone.year;
    document.getElementById('modal-image').src = milestone.image;
    document.getElementById('modal-image').alt = milestone.name;
    document.getElementById('modal-desc').innerHTML = `<strong>Brief Description:</strong> ${milestone.description}`;
    document.getElementById('modal-impact').innerHTML = `<strong>Performance Impact:</strong> ${milestone.impact}`;
    modalOverlay.classList.add('open');
}

function hideModal() {
    modalOverlay.classList.remove('open');
}

function filterAndSort() {
    const q = search.value.trim().toLowerCase();
    const filtered = milestones.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        (m.displayYear && m.displayYear.toLowerCase().includes(q)) ||
        String(m.year).includes(q)
    );

    filtered.sort((a, b) =>
        sort.value === 'asc' ? a.year - b.year : b.year - a.year
    );
    
    currentMilestones = filtered;
    
    clearSearchBtn.style.display = q ? 'block' : 'none';
    renderCards(filtered);
}

search.addEventListener('input', filterAndSort);
sort.addEventListener('change', filterAndSort);
clearSearchBtn.addEventListener('click', () => {
    search.value = '';
    filterAndSort();
});

timeline.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card) {
        const index = parseInt(card.dataset.index);
        const milestone = currentMilestones[index];
        showModal(milestone);
    }
});

closeButton.addEventListener('click', hideModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        hideModal();
    }
});

const modalImage = document.getElementById('modal-image');

modalImage.addEventListener('click', () => {
    modalImage.classList.toggle('zoomed');
});

filterAndSort();