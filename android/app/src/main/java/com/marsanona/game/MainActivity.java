package com.marsanona.game;

import android.os.Bundle;
import android.view.View;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    private final Runnable hideAgain = this::hideBars;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PhoneSoundPlugin.class);
        super.onCreate(savedInstanceState);
        hideBars();
        // A second swipe while the bars are out makes the phone keep them out. When that happens, hide them again after a moment.
        View screen = getWindow().getDecorView();
        ViewCompat.setOnApplyWindowInsetsListener(screen, (view, insets) -> {
            view.removeCallbacks(hideAgain);
            if (insets.isVisible(WindowInsetsCompat.Type.navigationBars()) || insets.isVisible(WindowInsetsCompat.Type.statusBars())) {
                view.postDelayed(hideAgain, 2500);
            }
            return ViewCompat.onApplyWindowInsets(view, insets);
        });
    }

    // After a call, a notification or another app, the phone may have put its bars back.
    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    // The phone's own bars (back, home, clock) come out with a swipe from the edge, and go away again by themselves.
    private void hideBars() {
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        bars.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        bars.hide(WindowInsetsCompat.Type.systemBars());
    }
}
