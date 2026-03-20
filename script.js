document.addEventListener('DOMContentLoaded', () => {
    // Search Highlight Logic
    const mainSearch = document.getElementById('mainSearch');
    
    if (mainSearch) {
        mainSearch.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase().trim();
            const cards = document.querySelectorAll('.m-card');
            let firstMatch = null;

            cards.forEach(card => {
                const name = card.getAttribute('data-name').toLowerCase();
                
                if (val !== "" && name.includes(val)) {
                    card.classList.add('search-highlight');
                    if (!firstMatch) firstMatch = card;
                } else {
                    card.classList.remove('search-highlight');
                }
            });

            // Smooth scroll to the first result found
            if (firstMatch) {
                firstMatch.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center', 
                    inline: 'center' 
                });
            }
        });
    }

    // Smooth Scroll for Navbar Links
    document.querySelectorAll('.nav-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Slider Navigation Logic
function moveSlider(dir) {
    const track = document.getElementById('topViewTrack');
    if (track) {
        // Scrolls by roughly the width of one image + gap
        track.scrollBy({ left: dir * 425, behavior: 'smooth' });
    }
}