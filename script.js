// Initialize Icons
lucide.createIcons();

// --- Navbar Scroll Effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mock Movie Data ---
// Using cinematic photos from Unsplash as mock posters
const mockMovies = {
    trending: [
        { id: 1, title: 'Inception', poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop' },
        { id: 2, title: 'Interstellar', poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&h=450&fit=crop' },
        { id: 3, title: 'The Dark Knight', poster: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=300&h=450&fit=crop' },
        { id: 4, title: 'Avatar', poster: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?w=300&h=450&fit=crop' },
        { id: 5, title: 'Dune', poster: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=300&h=450&fit=crop' },
        { id: 6, title: 'Blade Runner 2049', poster: 'https://images.unsplash.com/photo-1588665876356-b09b55502c46?w=300&h=450&fit=crop' },
        { id: 7, title: 'The Matrix', poster: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=300&h=450&fit=crop' },
        { id: 8, title: 'Joker', poster: 'https://images.unsplash.com/photo-1620336655055-088d06e36bf0?w=300&h=450&fit=crop' },
    ],
    popular: [
        { id: 9, title: 'Stranger Things', poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300&h=450&fit=crop' },
        { id: 10, title: 'Breaking Bad', poster: 'https://images.unsplash.com/photo-1580234797602-22c37b4a6217?w=300&h=450&fit=crop' },
        { id: 11, title: 'The Crown', poster: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=300&h=450&fit=crop' },
        { id: 12, title: 'Money Heist', poster: 'https://images.unsplash.com/photo-1621360841013-c76831f1e360?w=300&h=450&fit=crop' },
        { id: 13, title: 'The Witcher', poster: 'https://images.unsplash.com/photo-1596727147705-611529ce11f8?w=300&h=450&fit=crop' },
        { id: 14, title: 'Black Mirror', poster: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=450&fit=crop' },
        { id: 15, title: 'Narcos', poster: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=300&h=450&fit=crop' },
    ],
    action: [
        { id: 16, title: 'John Wick', poster: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=300&h=450&fit=crop' },
        { id: 17, title: 'Mad Max', poster: 'https://images.unsplash.com/photo-1549480017-d76466a4b7e8?w=300&h=450&fit=crop' },
        { id: 18, title: 'Die Hard', poster: 'https://images.unsplash.com/photo-1563600940388-1bf97e5b53d1?w=300&h=450&fit=crop' },
        { id: 19, title: 'Terminator 2', poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop' },
        { id: 20, title: 'Gladiator', poster: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=300&h=450&fit=crop' },
        { id: 21, title: '300', poster: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=300&h=450&fit=crop' },
    ],
    comedy: [
        { id: 22, title: 'Superbad', poster: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=300&h=450&fit=crop' },
        { id: 23, title: 'The Hangover', poster: 'https://images.unsplash.com/photo-1543794327-59a90fb33139?w=300&h=450&fit=crop' },
        { id: 24, title: 'Step Brothers', poster: 'https://images.unsplash.com/photo-1522069169874-c58e8bce11d1?w=300&h=450&fit=crop' },
        { id: 25, title: 'Anchorman', poster: 'https://images.unsplash.com/photo-1529156069898-49953eb1f5ce?w=300&h=450&fit=crop' },
        { id: 26, title: 'Dumb and Dumber', poster: 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=300&h=450&fit=crop' },
    ]
};

const categories = [
    { title: 'Trending Now', key: 'trending' },
    { title: 'Popular on Netflix', key: 'popular' },
    { title: 'Action Movies', key: 'action' },
    { title: 'Comedy Movies', key: 'comedy' }
];

// --- Render Movie Rows ---
const mainContent = document.getElementById('main-content');

categories.forEach(category => {
    const movies = mockMovies[category.key];
    
    // Create Row Container
    const rowEl = document.createElement('div');
    rowEl.className = 'movie-row';
    
    // Create Row Title
    const titleEl = document.createElement('h2');
    titleEl.className = 'row-title';
    titleEl.textContent = category.title;
    rowEl.appendChild(titleEl);
    
    // Create Posters Container
    const postersEl = document.createElement('div');
    postersEl.className = 'row-posters';
    
    // Create Cards
    movies.forEach(movie => {
        const cardEl = document.createElement('div');
        cardEl.className = 'movie-card';
        
        const imgEl = document.createElement('img');
        imgEl.src = movie.poster;
        imgEl.alt = movie.title;
        imgEl.loading = 'lazy'; // Improve performance
        
        cardEl.appendChild(imgEl);
        postersEl.appendChild(cardEl);
    });
    
    rowEl.appendChild(postersEl);
    mainContent.appendChild(rowEl);
});

// --- Google Antigravity Easter Egg (Matter.js) ---
const antigravityBtn = document.getElementById('antigravity-btn');
let gravityInitialized = false;

antigravityBtn.addEventListener('click', () => {
    if (gravityInitialized) return;
    gravityInitialized = true;
    
    document.body.classList.add('antigravity-active');
    
    // Destructure Matter.js objects
    const { Engine, Render, Runner, World, Bodies, Mouse, MouseConstraint, Events } = Matter;
    
    // Create Engine
    const engine = Engine.create();
    const world = engine.world;
    
    // Create Renderer
    const render = Render.create({
        element: document.getElementById('canvas-container'),
        engine: engine,
        options: {
            width: window.innerWidth,
            height: window.innerHeight,
            background: 'transparent',
            wireframes: false
        }
    });
    
    // Ensure canvas captures pointer events but remains invisible
    render.canvas.style.opacity = '0';
    render.canvas.style.position = 'fixed';
    render.canvas.style.top = '0';
    render.canvas.style.left = '0';
    
    Render.run(render);
    
    // Create Runner
    const runner = Runner.create();
    Runner.run(runner, engine);
    
    // Add Boundaries (Ground, Left Wall, Right Wall, Ceiling)
    const thickness = 500;
    const ground = Bodies.rectangle(window.innerWidth / 2, window.innerHeight + thickness / 2, window.innerWidth * 2, thickness, { isStatic: true });
    const leftWall = Bodies.rectangle(-thickness / 2, window.innerHeight / 2, thickness, window.innerHeight * 2, { isStatic: true });
    const rightWall = Bodies.rectangle(window.innerWidth + thickness / 2, window.innerHeight / 2, thickness, window.innerHeight * 2, { isStatic: true });
    
    World.add(world, [ground, leftWall, rightWall]);
    
    // Add Mouse Interaction
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
            stiffness: 0.2,
            render: { visible: false }
        }
    });
    World.add(world, mouseConstraint);
    
    // Keep mouse in sync with render canvas
    render.mouse = mouse;
    
    // Gather all target elements to make them fall
    const targetSelectors = [
        '.logo', 
        '.nav-links li', 
        '.profile img',
        '.hero-title', 
        '.hero-metadata',
        '.hero-description',
        '.btn', 
        '.movie-card', 
        '.row-title',
        '.social-links i', 
        '.footer-links li', 
        '.service-code',
        '#antigravity-btn'
    ];
    
    const elements = document.querySelectorAll(targetSelectors.join(', '));
    const domNodes = [];
    const bodies = [];
    
    // Hide scrolling containers to prevent issues
    document.querySelectorAll('.row-posters').forEach(el => el.style.overflow = 'visible');
    
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        
        // Skip hidden or empty elements
        if (rect.width === 0 || rect.height === 0) return;
        
        // Center position for Matter.js
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Create Physics Body
        const body = Bodies.rectangle(x, y, rect.width, rect.height, {
            restitution: 0.5,
            friction: 0.8,
            density: 0.005,
            frictionAir: 0.02
        });
        
        // Setup Element for Physics mode
        el.style.width = rect.width + 'px';
        el.style.height = rect.height + 'px';
        
        // Must move to fixed positioning relative to viewport
        el.style.position = 'fixed';
        el.style.top = '0px';
        el.style.left = '0px';
        
        // Add physics class to disable CSS transitions
        el.classList.add('physics-element');
        
        // Append to wrapper so it escapes clipping (overflow: hidden) contexts
        document.getElementById('gravity-wrapper').appendChild(el);
        
        bodies.push(body);
        domNodes.push({
            el: el,
            body: body,
            width: rect.width,
            height: rect.height
        });
    });
    
    World.add(world, bodies);
    
    // Update Element Positions based on Physics Engine
    Events.on(engine, 'afterUpdate', function() {
        for (let i = 0; i < domNodes.length; i++) {
            const { el, body, width, height } = domNodes[i];
            
            // Convert center (body.position) to top-left for CSS transform
            const translateX = body.position.x - width / 2;
            const translateY = body.position.y - height / 2;
            
            el.style.transform = `translate(${translateX}px, ${translateY}px) rotate(${body.angle}rad)`;
        }
    });
    
    // Change background text or alert
    document.querySelector('.hero-fade-bottom').style.display = 'none';
    
    // Resize handler for boundaries
    window.addEventListener('resize', () => {
        render.canvas.width = window.innerWidth;
        render.canvas.height = window.innerHeight;
        
        Matter.Body.setPosition(ground, { x: window.innerWidth / 2, y: window.innerHeight + thickness / 2 });
        Matter.Body.setPosition(rightWall, { x: window.innerWidth + thickness / 2, y: window.innerHeight / 2 });
    });
});
