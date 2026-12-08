package com.utilitypro.toolkit

import android.annotation.SuppressLint
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.viewinterop.AndroidView
import com.utilitypro.toolkit.ui.theme.UtilityProTheme

class MainActivity : ComponentActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge()
    setContent {
      UtilityProTheme {
        Surface(
          modifier = Modifier.fillMaxSize().safeDrawingPadding(),
          color = Color(0xFF0F0F1A)
        ) {
          UtilityProWebView()
        }
      }
    }
  }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
fun UtilityProWebView() {
  var webView by remember { mutableStateOf<WebView?>(null) }

  BackHandler(enabled = true) {
    val wv = webView
    if (wv != null) {
      wv.evaluateJavascript("if(window.APP && APP.currentView !== 'home'){ APP.showHome(); 'handled'; } else { 'exit'; }") { res ->
        if (res?.contains("exit") == true && wv.canGoBack()) {
          wv.goBack()
        }
      }
    }
  }

  AndroidView(
    modifier = Modifier.fillMaxSize(),
    factory = { context ->
      WebView(context).apply {
        webViewClient = WebViewClient()
        webChromeClient = WebChromeClient()
        settings.apply {
          javaScriptEnabled = true
          domStorageEnabled = true
          databaseEnabled = true
          allowFileAccess = true
          allowContentAccess = true
          @Suppress("DEPRECATION")
          allowFileAccessFromFileURLs = true
          @Suppress("DEPRECATION")
          allowUniversalAccessFromFileURLs = true
          cacheMode = WebSettings.LOAD_DEFAULT
          useWideViewPort = true
          loadWithOverviewMode = true
        }
        loadUrl("file:///android_asset/www/index.html")
        webView = this
      }
    }
  )
}
