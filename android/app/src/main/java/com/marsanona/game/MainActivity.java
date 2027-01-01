package com.marsanona.game;

import android.os.Bundle;
import android.view.View;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private static final int CHECK_EVERY = 2500;
    private final Runnable check = this::checkBars;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PhoneSoundPlugin.class);
        super.onCreate(savedInstanceState);
        hideBars();
    }

    // Gestures, notifications and calls can make the phone keep its bars out, and it does not always tell the app.
    // So hide them each time the game comes to the front, and look again every moment while it is there.
    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        getWindow().getDecorView().removeCallbacks(check);
        if (hasFocus) checkBars();
    }

    private void checkBars() {
        View screen = getWindow().getDecorView();
        hideBars();
        screen.removeCallbacks(check);
        screen.postDelayed(check, CHECK_EVERY);
    }

    // The phone's own bars (back, home, clock) come out with a swipe from the edge, and go away again by themselves.
    private void hideBars() {
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        bars.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        bars.hide(WindowInsetsCompat.Type.systemBars());
    }
}
