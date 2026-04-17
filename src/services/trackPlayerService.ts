import TrackPlayer, {Event} from 'react-native-track-player';

// Background service registered in index.js via TrackPlayer.registerPlaybackService()
module.exports = async function () {
  TrackPlayer.addEventListener(Event.RemotePause, () => TrackPlayer.pause());
  TrackPlayer.addEventListener(Event.RemotePlay, () => TrackPlayer.play());
  TrackPlayer.addEventListener(Event.RemoteStop, () => TrackPlayer.destroy());
};
