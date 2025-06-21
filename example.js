import { LogLevel, getTagged, setDefaultLogLevel } from 'bp_logger';
import * as streamedian from 'streamedian/player.js';
import WebsocketTransport from 'streamedian/transport/websocket.js';
import RTSPClient from 'streamedian/client/rtsp/client.js';
import { isSafari } from 'streamedian/core/util/browser.js';

// === Logging Configuration ===
setDefaultLogLevel(LogLevel.Debug);
getTagged("transport:ws").setLevel(LogLevel.Error);
getTagged("client:rtsp").setLevel(LogLevel.Debug);
getTagged("mse").setLevel(LogLevel.Debug);

// === Transport Configuration ===
const wsTransport = {
    constructor: WebsocketTransport,
    options: {
        socket: "wss://specforge.com/ws/" // Change this to your desired server
    }
};

// === Error Handler Function ===
function handlePlayerError(error) {
    console.error("Streamedian Player Error:", error);
    alert(`Failed to start player: ${error.message}`);
}

// === Credential Prompt Function ===
function promptCredentials(client) {
    return new Promise((resolve, reject) => {
        const credentials = prompt("Enter credentials in the format user:password");
        if (credentials) {
            const [user, password] = credentials.split(':');
            if (user && password) {
                client.setCredentials(user, password);
                resolve();
            } else {
                alert("Invalid format. Use user:password.");
                reject();
            }
        } else {
            reject();
        }
    });
}

// === Initialize Streamedian Player ===
const playerElementId = 'test_video';

window.StreamedianPlayer = new streamedian.WSPlayer(playerElementId, {
    modules: [
        {
            client: RTSPClient,
            transport: wsTransport
        }
    ],
    errorHandler: handlePlayerError,
    queryCredentials: promptCredentials
});

// === Handle URL Change via Button ===
const urlButton = document.getElementById('set_new_url');
const urlInput = document.getElementById('stream_url');

if (urlButton && urlInput) {
    urlButton.addEventListener('click', () => {
        const streamUrl = urlInput.value.trim();
        if (streamUrl) {
            window.StreamedianPlayer.setSource(streamUrl, streamedian.StreamType.RTSP);
        } else {
            alert("Please enter a valid RTSP stream URL.");
        }
    });
} else {
    console.warn("Required DOM elements for URL input are missing.");
}

// === Safari Warning (Optional) ===
if (isSafari) {
    console.warn("Safari detected: some features may not work as expected.");
}
