LOW SUN: the complete game

TO PLAY
The game has to be opened through a small web server. Double-clicking index.html will not work.
You need Python 3 (python.org) and a browser with WebGPU, such as a current Chrome or Edge.

  Windows: double-click start-windows.bat
  Mac:     open Terminal in this folder and run:  sh start-mac-linux.sh
  Linux:   the same as Mac

Then open http://localhost:8000 in your browser. Close the window to stop.

KEYS
Left/Right steer, Up tuck, Space slide, J or E jump, O auto ride, R start over, N another course, P pause, M mute, Q smoother or sharper picture

WHERE THINGS ARE
index.html       the page, its styles and the text on screen
game.js          riding, jumping, the rivals (RIVALS: names, speed, shirts), traffic
play.js          keys, messages, the finish screen
run-*.js         the three courses
main.js          drawing.  shaders.js: the graphics code, with the shirt colors (tint)
rocks.js         rockfalls, fallen trees, cones
sound.js         sound
assets*/         pictures, sounds and 3D shapes

CREDITS
Low Sun was created by @brandongalang. This copy adds Gribo, Gary, race places, jumping and auto ride.
No license comes with it, so ask him before you share or sell it.
