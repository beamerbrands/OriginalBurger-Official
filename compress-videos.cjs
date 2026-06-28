const ffmpeg = require('ffmpeg-static');
const { execSync } = require('child_process');

try {
  console.log('Optimizing vid-2.mp4 (faststart only)...');
  execSync(`"${ffmpeg}" -y -i src/components/videos/vid-2.mp4 -c copy -movflags +faststart src/components/videos/vid-2-opt.mp4`, { stdio: 'inherit' });
  
  console.log('Optimizing smashing-vid.mp4 (faststart only)...');
  execSync(`"${ffmpeg}" -y -i src/components/videos/smashing-vid.mp4 -c copy -movflags +faststart src/components/videos/smashing-vid-opt.mp4`, { stdio: 'inherit' });
  
  console.log('Optimization complete!');
} catch (e) {
  console.error('Optimization failed:', e);
}
