(function (Drupal, once) {
  Drupal.behaviors.ginUiModsUserMenuLabels = {
    attach(context) {
      once('gin-ui-mods-user-menu-account-link', '.toolbar-tab.user-menu .account a', context).forEach((link) => {
        link.textContent = 'View account';
      });

      once('gin-ui-mods-user-menu-account-edit-link', '.toolbar-tab.user-menu .account-edit a', context).forEach((link) => {
        link.textContent = 'Edit account';
      });

      // Gin hardcodes alt="Home" on the sidebar logo; name the logo too.
      once('gin-ui-mods-toolbar-logo-alt', '.toolbar-logo img', context).forEach((img) => {
        img.alt = 'LSU Libraries home';
      });
    }
  };
})(Drupal, once);