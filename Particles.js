function updateParticles(dt) {
    for (
        let i = particles.length - 1;
        i >= 0;
        i--
    ) {
        const p =
            particles[i];
        p.x +=
            p.vx * dt;
        p.y +=
            p.vy * dt;
        p.life -=
            dt * 2;
        if (p.life <= 0) {
            particles.splice(
                i,
                1
            );
        }
    }
}
