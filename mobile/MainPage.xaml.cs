#if ANDROID
using Android.Webkit;
using Microsoft.Maui.Handlers;
#endif

namespace SegaraNavMaui;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();

#if ANDROID
        WebViewHandler.Mapper.AppendToMapping("EnableGeoLocation", (handler, view) =>
        {
            handler.PlatformView.Settings.JavaScriptEnabled = true;
            handler.PlatformView.Settings.DomStorageEnabled = true;
            handler.PlatformView.Settings.MediaPlaybackRequiresUserGesture = false;
            handler.PlatformView.Settings.SetGeolocationEnabled(true);
            handler.PlatformView.SetWebChromeClient(new GeoWebChromeClient());
        });
#endif

        Loaded += async (_, _) =>
        {
            try
            {
                var status = await Permissions.CheckStatusAsync<Permissions.LocationWhenInUse>();
                if (status != PermissionStatus.Granted)
                {
                    await Permissions.RequestAsync<Permissions.LocationWhenInUse>();
                }
            }
            catch
            {
                // Abaikan error izin agar aplikasi tidak force close
            }
        };
    }

#if ANDROID
    private class GeoWebChromeClient : WebChromeClient
    {
        public override void OnGeolocationPermissionsShowPrompt(string? origin, GeolocationPermissions.ICallback? callback)
        {
            callback?.Invoke(origin, true, false);
        }
    }
#endif
}