package com.marsanona.game;

import android.content.Context;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Tells the game when it may make sound. Android gives the sound to one app at a time ("audio focus"):
 * a ringing phone, a call or an alarm takes it, and gives it back afterwards. See src/core/phone.js.
 */
@CapacitorPlugin(name = "PhoneSound")
public class PhoneSoundPlugin extends Plugin {

    private AudioManager audio;
    private AudioFocusRequest request; // Android 8 and newer
    private final AudioManager.OnAudioFocusChangeListener listener = this::changed;
    private boolean mayAsk = true; // false while we have it, or while Android will give it back by itself

    @Override
    public void load() {
        audio = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            request = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                .setAudioAttributes(
                    new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_GAME)
                        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                        .build()
                )
                .setAcceptsDelayedFocusGain(true)
                .setOnAudioFocusChangeListener(listener)
                .build();
        }
    }

    private void changed(int change) {
        if (change == AudioManager.AUDIOFOCUS_GAIN) {
            mayAsk = false;
            tell(true);
        } else if (change == AudioManager.AUDIOFOCUS_LOSS) {
            mayAsk = true;
            tell(false);
        } else if (change == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
            mayAsk = false;
            tell(false);
        }
        // a short notification sound only makes us softer, and Android does that by itself
    }

    private void askForSound() {
        int answer = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? audio.requestAudioFocus(request)
            : audio.requestAudioFocus(listener, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN);
        mayAsk = answer == AudioManager.AUDIOFOCUS_REQUEST_FAILED;
        tell(answer == AudioManager.AUDIOFOCUS_REQUEST_GRANTED); // not now: a call is going on
    }

    private void tell(boolean on) {
        JSObject data = new JSObject();
        data.put("on", on);
        notifyListeners("sound", data, true);
    }

    /** The player tapped while the game is silent. */
    @PluginMethod
    public void ask(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (mayAsk) askForSound();
            call.resolve();
        });
    }

    @Override
    protected void handleOnResume() {
        askForSound();
    }

    @Override
    protected void handleOnPause() {
        tell(false);
    }

    @Override
    protected void handleOnStop() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) audio.abandonAudioFocusRequest(request);
        else audio.abandonAudioFocus(listener);
    }
}
