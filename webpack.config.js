var Encore = require("@symfony/webpack-encore");

// Manually configure the runtime environment if not already configured yet by the "encore" command.
// It's useful when you use tools that rely on webpack.config.js file.
if (!Encore.isRuntimeEnvironmentConfigured()) {
  Encore.configureRuntimeEnvironment(process.env.NODE_ENV || "dev");
}

Encore
  // directory where compiled assets will be stored
  .setOutputPath("public/build/")
  // public path used by the web server to access the output path
  // .setPublicPath('/aion-front/public/build')
  .setPublicPath("/build")
  // only needed for CDN's or sub-directory deploy
  //.setManifestKeyPrefix('build/')

  /*
   * ENTRY CONFIG
   *
   * Add 1 entry for each "page" of your app
   * (including one that's included on every page - e.g. "app")
   *
   * Each entry will result in one JavaScript file (e.g. app.js)
   * and one CSS file (e.g. app.css) if your JavaScript imports CSS.
   */
  .addEntry("app-base", "./assets/base/base.js")
  .addEntry("app-home", "./assets/home/home.js")

  .addEntry("app-admin-base", "./assets/admin_panel/base/base.js")
  .addEntry(
    "app-admin-dashboard",
    "./assets/admin_panel/dashboard/dashboard.js"
  )
  .addEntry(
    "app-admin-userpanel",
    "./assets/admin_panel/userpanel/userpanel.js"
  )
  .addEntry(
    "app-admin-devicepanel",
    "./assets/admin_panel/devicepanel/devicepanel.js"
  )
  .addEntry(
    "app-admin-levelpanel",
    "./assets/admin_panel/levelpanel/levelpanel.js"
  )
  .addEntry(
    "app-admin-vehiclepanel",
    "./assets/admin_panel/vehiclepanel/vehiclepanel.js"
  )
  .addEntry(
    "app-admin-configpanel",
    "./assets/admin_panel/configpanel/configpanel.js"
  )
  .addEntry(
    "app-admin-config-fuel",
    "./assets/admin_panel/configpanel/fuel/fuel.js"
  )
  .addEntry(
    "app-admin-config-dept",
    "./assets/admin_panel/configpanel/department/dept.js"
  )
  .addEntry(
    "app-admin-config-card",
    "./assets/admin_panel/configpanel/card_config/card_config.js"
  )
  .addEntry("app-admin-mailc", "./assets/admin_panel/userpanel/mailing.js")
  .addEntry("app-user-report", "./assets/end_user/report/report.js")
  .addEntry("app-user-fuel", "./assets/end_user/fuel/fuel.js")
  //.addEntry('page1', './assets/page1.js')
  //.addEntry('page2', './assets/page2.js')

  // When enabled, Webpack "splits" your files into smaller pieces for greater optimization.
  .splitEntryChunks()

  // will require an extra script tag for runtime.js
  // but, you probably want this, unless you're building a single-page app
  .enableSingleRuntimeChunk()

  /*
   * FEATURE CONFIG
   *
   * Enable & configure other features below. For a full
   * list of features, see:
   * https://symfony.com/doc/current/frontend.html#adding-more-features
   */
  .cleanupOutputBeforeBuild()
  .enableBuildNotifications()
  .enableSourceMaps(!Encore.isProduction())
  // enables hashed filenames (e.g. app.abc123.css)
  .enableVersioning(Encore.isProduction())

  // enables @babel/preset-env polyfills
  .configureBabelPresetEnv((config) => {
    config.useBuiltIns = "usage";
    config.corejs = 3;
  })

  // enables Sass/SCSS support
  .enableSassLoader()

  // uncomment if you use TypeScript
  //.enableTypeScriptLoader()

  // uncomment to get integrity="..." attributes on your script & link tags
  // requires WebpackEncoreBundle 1.4 or higher
  //.enableIntegrityHashes(Encore.isProduction())

  // uncomment if you're having problems with a jQuery plugin
  //.autoProvidejQuery()

  // uncomment if you use API Platform Admin (composer req api-admin)
  .enableReactPreset()
  .addEntry("admin-common", "./assets/react_components/Common/Common")
  .addEntry(
    "admin-dashboard-chart",
    "./assets/react_components/DashboardCharts/DashboardVehicleTypeChart"
  )
  .addEntry(
    "admin-level-canvas",
    "./assets/react_components/LevelCanvas/LevelCanvas"
  )
  .addEntry(
    "admin-level-tree",
    "./assets/react_components/LevelCanvas/LevelMap"
  )
  .addEntry(
    "admin-addons-modules",
    "./assets/admin_panel/addons/modules/modules.js"
  )
  .addEntry(
    "admin-addons-city-bus-index",
    "./assets/admin_panel/addons/citybus/index/index.js"
  )
  .addEntry(
    "admin-addons-city-way-config",
    "./assets/admin_panel/addons/citybus/config/way_map/waymap.js"
  )
  .addEntry(
    "admin-addons-city-route-config",
    "./assets/admin_panel/addons/citybus/config/route_map/routemap.js"
  )
  .addEntry(
    "admin-addons-city-route-view",
    "./assets/admin_panel/addons/citybus/config/route_view/route_view.js"
  )
  // .addEntry('user-home-map', './assets/react_components/leafletMapHome/LeafletMapHome')
  // .addEntry('react-components', './assets/react_components/components/componentList.js')
  .addEntry(
    "user-map-dashboard",
    "./assets/end_user/map_dashboard/map_dashboard.js"
  )
  .addEntry("user-amq-map", "./assets/end_user/live_amq/live_amq.js")
  .addEntry("user-play-map", "./assets/end_user/playback/playback.js")
  .addEntry("user-home", "./assets/end_user/user/user_home.scss")
  .addEntry("user-search-bar", "./assets/end_user/user/search_bar.scss")
  .addEntry("user-security", "./assets/end_user/security/security.js")
  .addEntry("user-xls", "./assets/end_user/xls_module/xls.js")
  .addEntry("user-umap", "./assets/end_user/umap/umap.js")
  .addEntry("user-report", "./assets/end_user/home_report/home_report.js")
  .addEntry(
    "user-add-one-geo-report",
    "./assets/end_user/addon/geofence_report/greport.js"
  )
  .addEntry(
    "user-push-messages",
    "./assets/end_user/push_messages/push_messages.js"
  )

  .addEntry("geo-base", "./assets/geo_fence_module/base/base.js")
  .addEntry("geo-end-user", "./assets/geo_fence_module/end_user/end_user.js")

  .addEntry("custom-base", "./assets/custom_map_module/base/base.js")
  .addEntry(
    "custom-end-cmap",
    "./assets/custom_map_module/end_user_cmap/end_user_cmap.js"
  )

  // .addEntry('react-map', './assets/map_module/leaflet/MapComponent.js')
  .addEntry(
    "react-map-geo",
    "./assets/geo_fence_module/map/GeoFenceMapComponent.js"
  )
  .addEntry(
    "react-map-cus",
    "./assets/custom_map_module/map/CustomMapComponent.js"
  )
  .addEntry(
    "react-amq-user",
    "./assets/notification_module/UserNotifyComponent.js"
  )
  .addEntry(
    "react-amq-sensor",
    "./assets/notification_module/SensorNotifyComponent.js"
  )
  .addEntry("react-home-map", "./assets/end_user/home_map/home_map.js")

  .addEntry("app-super-admin-base", "./assets/super_admin_module/base/base.js")
  .addEntry(
    "app-super-admin-company",
    "./assets/super_admin_module/company/company.js"
  )
  .addEntry(
    "app-super-admin-company-config",
    "./assets/super_admin_module/company_config/company_config.js"
  )
  .addEntry(
    "app-super-admin-config",
    "./assets/super_admin_module/config/config.js"
  )
  .addEntry(
    "app-super-admin-billing",
    "./assets/super_admin_module/billing/billing.js"
  )
  .addEntry(
    "app-super-admin-package",
    "./assets/super_admin_module/package/package.js"
  )
  .addEntry(
    "app-super-admin-package-config",
    "./assets/super_admin_module/package_config/package_config.js"
  )
  .addEntry(
    "app-super-admin-new-invoice",
    "./assets/super_admin_module/new_invoice/new_invoice.js"
  )
  .addEntry(
    "app-super-admin-payment",
    "./assets/super_admin_module/payment/payment.js"
  )
  .addEntry(
    "app-super-admin-dashboard",
    "./assets/super_admin_module/dashboard/dashboard.js"
  )
  .addEntry(
    "app-super-admin-devicepanel",
    "./assets/super_admin_module/devicepanel/devicepanel.js"
  )
  .addEntry(
    "app-helper-device-filter",
    "./assets/super_admin_module/helper/device_filter.js"
  )
  .addEntry(
    "app-device-geo-summary",
    "./assets/super_admin_module/geo-history/geo_history.js"
  )
  .addEntry("app-user-service", "./assets/end_user/service/service.js")

  .addEntry(
    "system-user-access",
    "./assets/system_module/user_access/user_access.js"
  )
  .addEntry(
    "app-admin-servicepanel",
    "./assets/admin_panel/servicepanel/servicepanel.js"
  )

  .addEntry(
    "app-admin-device-sensor-alert",
    "./assets/admin_panel/devicepanel/sensorconfig/index.js"
  )

  .addEntry(
    "app-drive-master-index",
    "./assets/drive_master_module/index/index.js"
  )
  .addEntry(
    "app-drive-master-driver-list",
    "./assets/drive_master_module/driver_list/index.js"
  )
  .addEntry(
    "app-drive-master-driver-config",
    "./assets/drive_master_module/driver_config/index.js"
  )
  .addEntry(
    "app-drive-master-route-list",
    "./assets/drive_master_module/route_list/index.js"
  )
  .addEntry(
    "app-drive-master-vehicle-list",
    "./assets/drive_master_module/vehicle_list/index.js"
  )
  .addEntry(
    "app-drive-master-scheduling-list",
    "./assets/drive_master_module/scheduling_list/index.js"
  )
  .addEntry(
    "app-drive-master-trip-summary",
    "./assets/drive_master_module/trip_summary/index.js"
  )
  .addEntry(
    "app-drive-master-trip-geo-view",
    "./assets/drive_master_module/trip_geo_view/index.js"
  )
  .addEntry(
    "app-drive-master-manual-trip",
    "./assets/drive_master_module/manual_entry/trip_entry/index.js"
  )

  .addEntry(
    "app-dm-extend-ac-index",
    "./assets/drive_master_module/dm_extend_module/allocation_control/index/index.js"
  )
  .addEntry(
    "vehicle_allocation",
    "./assets/drive_master_module/dm_extend_module/allocation_control/vehicle_allocation/index.js"
  )

  .addEntry(
    "app-dm-extend-ar-index",
    "./assets/drive_master_module/dm_extend_module/allocation_request/index/index.js"
  )
  .addEntry(
    "app-dm-extend-ar-list",
    "./assets/drive_master_module/dm_extend_module/allocation_request/list/index.js"
  )
  .addEntry(
    "app-dm-extend-ar-form",
    "./assets/drive_master_module/dm_extend_module/allocation_request/form/index.js"
  )

  .addEntry(
    "react-public-map",
    "./assets/public_module/live_track/live_track.js"
  )

  .addEntry("app-public-privacy", "./assets/public_module/privacy/privacy.js");

module.exports = Encore.getWebpackConfig();
