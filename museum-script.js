document.getElementById('collectionSearch').addEventListener('input', function(e) {
    const term = e.target.value.toLowerCase().trim();
    
    // Remove highlight and resume motion
    document.querySelectorAll('.m-item').forEach(item => {
        item.classList.remove('search-highlight');
        const track = item.closest('.marquee-track');
        if (track) track.style.animationPlayState = 'running';
    });

    if (term !== "") {
        const target = document.getElementById(term);
        if (target) {
            target.classList.add('search-highlight');
            
            // Pause the specific track
            const parentTrack = target.closest('.marquee-track');
            if (parentTrack) {
                parentTrack.style.animationPlayState = 'paused';
            }

            target.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center', 
                inline: 'center' 
            });
        }
    }
});