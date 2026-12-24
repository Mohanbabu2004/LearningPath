package com.mohanbabu.learningpath;

import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.splashscreen.SplashScreen;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private static final String APP_LINK_HOST = "learningpath-m83v.onrender.com";
    private static final String GH_PAGES_HOST = "mohanbabu2004.github.io";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);

        // Keep app cleanly inside Android system bars (below status bar & above nav bar, no overlap)
        WindowCompat.setDecorFitsSystemWindows(getWindow(), true);
        int barColor = Color.parseColor("#080B1A");
        getWindow().setStatusBarColor(barColor);
        getWindow().setNavigationBarColor(barColor);
        WindowInsetsControllerCompat controller =
            WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.setAppearanceLightStatusBars(false);
            controller.setAppearanceLightNavigationBars(false);
        }

        View rootContent = findViewById(android.R.id.content);
        if (rootContent != null) {
            rootContent.setBackgroundColor(barColor);
            ViewCompat.setOnApplyWindowInsetsListener(rootContent, (view, windowInsets) -> {
                Insets bars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                );
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsetsCompat.CONSUMED;
            });
            ViewCompat.requestApplyInsets(rootContent);
        }

        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            WebSettings settings = webView.getSettings();
            settings.setDomStorageEnabled(true);
            settings.setJavaScriptEnabled(true);
            settings.setCacheMode(WebSettings.LOAD_DEFAULT);
            webView.addJavascriptInterface(new LearningPathNativeBridge(this), "LearningPathNative");
        }

        handleDeepLinkIntent(getIntent());

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView webView = getBridge() != null ? getBridge().getWebView() : null;
                if (webView != null && webView.canGoBack()) {
                    webView.goBack();
                } else {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                    setEnabled(true);
                }
            }
        });
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleDeepLinkIntent(intent);
    }

    private void handleDeepLinkIntent(Intent intent) {
        if (intent == null || !Intent.ACTION_VIEW.equals(intent.getAction())) {
            return;
        }
        Uri data = intent.getData();
        if (data == null) {
            return;
        }
        String scheme = data.getScheme();
        String host = data.getHost();
        boolean isHttpsAppLink = "https".equalsIgnoreCase(scheme)
            && (APP_LINK_HOST.equalsIgnoreCase(host) || GH_PAGES_HOST.equalsIgnoreCase(host));
        boolean isCustomScheme = "learningpath".equalsIgnoreCase(scheme);
        if (!isHttpsAppLink && !isCustomScheme) {
            return;
        }
        if (getBridge() == null || getBridge().getWebView() == null) {
            return;
        }

        String path = data.getEncodedPath();
        if (GH_PAGES_HOST.equalsIgnoreCase(host) && path != null && path.toLowerCase().startsWith("/learningpath")) {
            path = path.substring("/learningpath".length());
        }
        if (path == null || path.isEmpty()) {
            path = "/";
        }
        String query = data.getEncodedQuery() != null ? "?" + data.getEncodedQuery() : "";
        String fragment = data.getEncodedFragment() != null ? "#" + data.getEncodedFragment() : "";
        final String targetUrl = "https://localhost" + path + query + fragment;

        WebView webView = getBridge().getWebView();
        webView.post(() -> webView.loadUrl(targetUrl));
    }

    public class LearningPathNativeBridge {
        private final Context context;

        public LearningPathNativeBridge(Context context) {
            this.context = context;
        }

        @JavascriptInterface
        public void share(String title, String text, String url) {
            String subject = (title != null && !title.isEmpty()) ? title : "LearningPath";
            String body = ((text != null && !text.isEmpty())
                ? text + "\n"
                : "Learn Coding the Easy Way on LearningPath!\n")
                + ((url != null && !url.isEmpty()) ? url : "https://learningpath-m83v.onrender.com");

            Intent intent = new Intent(Intent.ACTION_SEND);
            intent.setType("text/plain");
            intent.putExtra(Intent.EXTRA_SUBJECT, subject);
            intent.putExtra(Intent.EXTRA_TEXT, body);
            runOnUiThread(() ->
                startActivity(Intent.createChooser(intent, "Share LearningPath"))
            );
        }

        @JavascriptInterface
        public boolean isOnline() {
            ConnectivityManager cm =
                (ConnectivityManager) context.getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network network = cm.getActiveNetwork();
            if (network == null) return false;
            NetworkCapabilities caps = cm.getNetworkCapabilities(network);
            return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        }
    }
}
