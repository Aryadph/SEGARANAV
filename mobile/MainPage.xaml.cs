namespace SegaraNavMaui;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        Loaded += async (_, _) =>
        {
            await Permissions.RequestAsync<Permissions.LocationWhenInUse>();
        };
    }
}