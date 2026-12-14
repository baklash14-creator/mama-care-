package com.salonelife.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.Locale;

/* Shows the Salone Life game full screen. The game updates itself from the website,
   and keeps working without internet after the first time. */
public class MainActivity extends Activity {
    private static final String HOST = "mama-care-five.vercel.app";
    private static final String HOME = "https://" + HOST + "/";
    private WebView webView;
    private TextToSpeech voice;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#0b1622"));
        setContentView(webView);
        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        voice = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) voice.setLanguage(Locale.UK);
        });
        // Only the game's own pages load here, so only they can reach this.
        webView.addJavascriptInterface(new Bridge(), "SaloneAndroid");
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if ("https".equals(url.getScheme()) && HOST.equals(url.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url));
                } catch (ActivityNotFoundException e) {
                    return true;
                }
                return true;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (!request.isForMainFrame()) return;
                view.loadDataWithBaseURL(null,
                        "<meta name=viewport content='width=device-width'>"
                        + "<body style='background:#0b1622;color:#fff;font-family:sans-serif;text-align:center;padding:30% 24px'>"
                        + "<h2>No connection</h2><p>You need internet the first time you open the game.</p>"
                        + "<p><a style='color:#35d26a;font-size:20px' href='" + HOME + "'>Try again</a></p>",
                        "text/html", "utf-8", null);
            }
        });
        webView.loadUrl(HOME);
    }

    private class Bridge {
        @JavascriptInterface
        public void speak(String text) {
            if (voice != null) voice.speak(text, TextToSpeech.QUEUE_FLUSH, null, "salone");
        }
    }

    @Override
    public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (focused) getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override
    protected void onPause() {
        webView.onPause();
        if (voice != null) voice.stop();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        webView.onResume();
    }

    @Override
    protected void onDestroy() {
        if (voice != null) voice.shutdown();
        webView.destroy();
        super.onDestroy();
    }
}
