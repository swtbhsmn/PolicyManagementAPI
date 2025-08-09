const os = require('os');

function getCpuPercent() {
    const load = os.loadavg()[0];
    const cores = os.cpus().length || 1;
    const percent = (load / cores) * 100;
    return percent;
}

function startMonitor(thresholdPercent = 70, intervalMs = 5000) {
    console.log('Starting CPU monitor. Threshold:', thresholdPercent + '%');
    let percentMessage = null
    setInterval(() => {
        try {
            const pct = getCpuPercent();
            percentMessage = `${new Date().toISOString()} CPU estimate: ${pct.toFixed(2)}%`
            console.log(percentMessage);
            if (pct >= thresholdPercent) {
                console.warn('CPU >= threshold. Exiting process to allow external supervisor to restart.');
                process.exit(1);
            }
        } catch (e) {
            console.error('CPU monitor error', e);
        }
    }, intervalMs);
    return percentMessage
}

module.exports = { startMonitor, getCpuPercent };
