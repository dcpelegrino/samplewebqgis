var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PangasinanProvincialBoundary_1 = new ol.format.GeoJSON();
var features_PangasinanProvincialBoundary_1 = format_PangasinanProvincialBoundary_1.readFeatures(json_PangasinanProvincialBoundary_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PangasinanProvincialBoundary_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PangasinanProvincialBoundary_1.addFeatures(features_PangasinanProvincialBoundary_1);
var lyr_PangasinanProvincialBoundary_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PangasinanProvincialBoundary_1, 
                style: style_PangasinanProvincialBoundary_1,
                popuplayertitle: 'Pangasinan Provincial Boundary',
                interactive: true,
                title: '<img src="styles/legend/PangasinanProvincialBoundary_1.png" /> Pangasinan Provincial Boundary'
            });
var format_EVBRTProposedRoutes_2 = new ol.format.GeoJSON();
var features_EVBRTProposedRoutes_2 = format_EVBRTProposedRoutes_2.readFeatures(json_EVBRTProposedRoutes_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EVBRTProposedRoutes_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EVBRTProposedRoutes_2.addFeatures(features_EVBRTProposedRoutes_2);
var lyr_EVBRTProposedRoutes_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EVBRTProposedRoutes_2, 
                style: style_EVBRTProposedRoutes_2,
                popuplayertitle: 'EV-BRT Proposed Routes',
                interactive: true,
    title: 'EV-BRT Proposed Routes<br />\
    <img src="styles/legend/EVBRTProposedRoutes_2_0.png" /> Provincial Capitol -  Binalonan<br />\
    <img src="styles/legend/EVBRTProposedRoutes_2_1.png" /> Provincial Capitol - SM Rosales<br />\
    <img src="styles/legend/EVBRTProposedRoutes_2_2.png" /> Provincial Capitol - Urdaneta City<br />\
    <img src="styles/legend/EVBRTProposedRoutes_2_3.png" /> Provincial Capitol - Villasis<br />\
    <img src="styles/legend/EVBRTProposedRoutes_2_4.png" /> SM Rosales - Sison<br />' });
var format_WesternPangasinan_3 = new ol.format.GeoJSON();
var features_WesternPangasinan_3 = format_WesternPangasinan_3.readFeatures(json_WesternPangasinan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WesternPangasinan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WesternPangasinan_3.addFeatures(features_WesternPangasinan_3);
var lyr_WesternPangasinan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WesternPangasinan_3, 
                style: style_WesternPangasinan_3,
                popuplayertitle: 'Western Pangasinan',
                interactive: true,
    title: 'Western Pangasinan<br />\
    <img src="styles/legend/WesternPangasinan_3_0.png" /> Alaminos - Agno via Mabini<br />\
    <img src="styles/legend/WesternPangasinan_3_1.png" /> Alaminos - Agno<br />\
    <img src="styles/legend/WesternPangasinan_3_2.png" /> Alaminos - Anda<br />\
    <img src="styles/legend/WesternPangasinan_3_3.png" /> Alaminos - Bani<br />\
    <img src="styles/legend/WesternPangasinan_3_4.png" /> Alaminos - Bolinao<br />\
    <img src="styles/legend/WesternPangasinan_3_5.png" /> Alaminos - Bolinao UVE<br />\
    <img src="styles/legend/WesternPangasinan_3_6.png" /> Alaminos - Dasol<br />\
    <img src="styles/legend/WesternPangasinan_3_7.png" /> Alaminos - Infanta<br />\
    <img src="styles/legend/WesternPangasinan_3_8.png" /> Sual - Alaminos<br />' });
var format_EasternPangasinan_4 = new ol.format.GeoJSON();
var features_EasternPangasinan_4 = format_EasternPangasinan_4.readFeatures(json_EasternPangasinan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EasternPangasinan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EasternPangasinan_4.addFeatures(features_EasternPangasinan_4);
var lyr_EasternPangasinan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EasternPangasinan_4, 
                style: style_EasternPangasinan_4,
                popuplayertitle: 'Eastern Pangasinan',
                interactive: true,
    title: 'Eastern Pangasinan<br />\
    <img src="styles/legend/EasternPangasinan_4_0.png" /> Balungao - Sta. Maria<br />\
    <img src="styles/legend/EasternPangasinan_4_1.png" /> Binalonan - SM Rosales via Asingan<br />\
    <img src="styles/legend/EasternPangasinan_4_2.png" /> Binalonan - Villasis via Asingan<br />\
    <img src="styles/legend/EasternPangasinan_4_3.png" /> Carmen - Tayug<br />\
    <img src="styles/legend/EasternPangasinan_4_4.png" /> Carmen - Umingan<br />\
    <img src="styles/legend/EasternPangasinan_4_5.png" /> Tayug - Natividad - San Nicolas<br />\
    <img src="styles/legend/EasternPangasinan_4_6.png" /> Tayug - San Quintin - Natividad<br />\
    <img src="styles/legend/EasternPangasinan_4_7.png" /> Tayug - Sta. Maria<br />\
    <img src="styles/legend/EasternPangasinan_4_8.png" /> Tayug - Urdaneta City via Asingan<br />\
    <img src="styles/legend/EasternPangasinan_4_9.png" /> Umingan - Tayug<br />\
    <img src="styles/legend/EasternPangasinan_4_10.png" /> Urdaneta City - Carmen<br />\
    <img src="styles/legend/EasternPangasinan_4_11.png" /> Urdaneta City - Pozorrubio<br />\
    <img src="styles/legend/EasternPangasinan_4_12.png" /> Urdaneta City - San Manuel<br />\
    <img src="styles/legend/EasternPangasinan_4_13.png" /> Urdaneta City - Sison<br />\
    <img src="styles/legend/EasternPangasinan_4_14.png" /> Urdaneta City - Umingan<br />' });
var format_CentraltoWesternPangasinan_5 = new ol.format.GeoJSON();
var features_CentraltoWesternPangasinan_5 = format_CentraltoWesternPangasinan_5.readFeatures(json_CentraltoWesternPangasinan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CentraltoWesternPangasinan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CentraltoWesternPangasinan_5.addFeatures(features_CentraltoWesternPangasinan_5);
var lyr_CentraltoWesternPangasinan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CentraltoWesternPangasinan_5, 
                style: style_CentraltoWesternPangasinan_5,
                popuplayertitle: 'Central to Western Pangasinan',
                interactive: true,
    title: 'Central to Western Pangasinan<br />\
    <img src="styles/legend/CentraltoWesternPangasinan_5_0.png" /> Dagupan - Alaminos (UVE)<br />\
    <img src="styles/legend/CentraltoWesternPangasinan_5_1.png" /> Dagupan - Anda<br />\
    <img src="styles/legend/CentraltoWesternPangasinan_5_2.png" /> Dagupan - Bolinao<br />\
    <img src="styles/legend/CentraltoWesternPangasinan_5_3.png" /> Dagupan - Bolinao (UVE)<br />\
    <img src="styles/legend/CentraltoWesternPangasinan_5_4.png" /> Dagupan - Sual<br />' });
var format_CentraltoEastern_6 = new ol.format.GeoJSON();
var features_CentraltoEastern_6 = format_CentraltoEastern_6.readFeatures(json_CentraltoEastern_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CentraltoEastern_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CentraltoEastern_6.addFeatures(features_CentraltoEastern_6);
var lyr_CentraltoEastern_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CentraltoEastern_6, 
                style: style_CentraltoEastern_6,
                popuplayertitle: 'Central to Eastern',
                interactive: true,
    title: 'Central to Eastern<br />\
    <img src="styles/legend/CentraltoEastern_6_0.png" /> Bayambang - SM Rosales Terminal<br />\
    <img src="styles/legend/CentraltoEastern_6_1.png" /> Bayambang - Binalonan<br />\
    <img src="styles/legend/CentraltoEastern_6_2.png" /> Dagupan - Carmen<br />\
    <img src="styles/legend/CentraltoEastern_6_3.png" /> Dagupan - Laoac<br />\
    <img src="styles/legend/CentraltoEastern_6_4.png" /> Dagupan - Pozorrubio<br />\
    <img src="styles/legend/CentraltoEastern_6_5.png" /> Dagupan - Sta. Maria<br />\
    <img src="styles/legend/CentraltoEastern_6_6.png" /> Dagupan - Tayug (UVE)<br />\
    <img src="styles/legend/CentraltoEastern_6_7.png" /> Dagupan - Urdaneta (UVE)<br />\
    <img src="styles/legend/CentraltoEastern_6_8.png" /> Lingayen - Urdaneta City<br />\
    <img src="styles/legend/CentraltoEastern_6_9.png" /> Malasiqui - SM Rosales<br />\
    <img src="styles/legend/CentraltoEastern_6_10.png" /> Malasiqui - Villasis<br />\
    <img src="styles/legend/CentraltoEastern_6_11.png" /> Manaoag - Binalonan<br />\
    <img src="styles/legend/CentraltoEastern_6_12.png" /> Manaoag - Urdaneta City<br />\
    <img src="styles/legend/CentraltoEastern_6_13.png" /> Mapandan - Amaia<br />\
    <img src="styles/legend/CentraltoEastern_6_14.png" /> Mapandan - Manaoag - Urdaneta City VV<br />\
    <img src="styles/legend/CentraltoEastern_6_15.png" /> Mapandan - Manaoag - Urdaneta City - Mapandan Loop<br />\
    <img src="styles/legend/CentraltoEastern_6_16.png" /> San Jacinto - Pozorrubio<br />\
    <img src="styles/legend/CentraltoEastern_6_17.png" /> Urdaneta City - Manaoag via Binalonan<br />' });
var format_CentralPangasinan_7 = new ol.format.GeoJSON();
var features_CentralPangasinan_7 = format_CentralPangasinan_7.readFeatures(json_CentralPangasinan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CentralPangasinan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CentralPangasinan_7.addFeatures(features_CentralPangasinan_7);
var lyr_CentralPangasinan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CentralPangasinan_7, 
                style: style_CentralPangasinan_7,
                popuplayertitle: 'Central Pangasinan',
                interactive: true,
    title: 'Central Pangasinan<br />\
    <img src="styles/legend/CentralPangasinan_7_0.png" /> Dagupan - Aguilar<br />\
    <img src="styles/legend/CentralPangasinan_7_1.png" /> Dagupan - Bayambang<br />\
    <img src="styles/legend/CentralPangasinan_7_2.png" /> Dagupan - Calasiao<br />\
    <img src="styles/legend/CentralPangasinan_7_3.png" /> Dagupan - Malasiqui<br />\
    <img src="styles/legend/CentralPangasinan_7_4.png" /> Dagupan - Manaoag<br />\
    <img src="styles/legend/CentralPangasinan_7_5.png" /> Dagupan - Mangatarem (MINIBUS)<br />\
    <img src="styles/legend/CentralPangasinan_7_6.png" /> Dagupan - Mangatarem (UVE)<br />\
    <img src="styles/legend/CentralPangasinan_7_7.png" /> Dagupan - Mapandan<br />\
    <img src="styles/legend/CentralPangasinan_7_8.png" /> Dagupan - Mapandan via Tuliao<br />\
    <img src="styles/legend/CentralPangasinan_7_9.png" /> Dagupan - Puregold Calasiao Loop via De Venecia<br />\
    <img src="styles/legend/CentralPangasinan_7_10.png" /> Dagupan - San Carlos<br />\
    <img src="styles/legend/CentralPangasinan_7_11.png" /> Dagupan - San Fabian<br />\
    <img src="styles/legend/CentralPangasinan_7_12.png" /> Dagupan - San Fabian via Bonuan<br />\
    <img src="styles/legend/CentralPangasinan_7_13.png" /> Dagupan - Sta. Barbara<br />\
    <img src="styles/legend/CentralPangasinan_7_14.png" /> Dagupan - Urbiztondo<br />\
    <img src="styles/legend/CentralPangasinan_7_15.png" /> Dagupan - Villa Sta. Barbara<br />\
    <img src="styles/legend/CentralPangasinan_7_16.png" /> La Tondeña - Malasiqui<br />\
    <img src="styles/legend/CentralPangasinan_7_17.png" /> Lingayen - Aguilar<br />\
    <img src="styles/legend/CentralPangasinan_7_18.png" /> Lingayen - Bayambang<br />\
    <img src="styles/legend/CentralPangasinan_7_19.png" /> Lingayen - Dagupan<br />\
    <img src="styles/legend/CentralPangasinan_7_20.png" /> Lingayen - Manaoag (UVE to PUJ)<br />\
    <img src="styles/legend/CentralPangasinan_7_21.png" /> Lingayen - Mangatarem<br />\
    <img src="styles/legend/CentralPangasinan_7_22.png" /> Lingayen-  San Carlos<br />\
    <img src="styles/legend/CentralPangasinan_7_23.png" /> San Carlos - Aguilar<br />\
    <img src="styles/legend/CentralPangasinan_7_24.png" /> San Carlos - Bayambang<br />\
    <img src="styles/legend/CentralPangasinan_7_25.png" /> San Carlos - Malasiqui<br />\
    <img src="styles/legend/CentralPangasinan_7_26.png" /> San Carlos - Mangatarem<br />\
    <img src="styles/legend/CentralPangasinan_7_27.png" /> San Carlos - Urbiztondo<br />\
    <img src="styles/legend/CentralPangasinan_7_28.png" /> San Fabian - Manaoag via San Vicente SJ<br />' });
var group_LPTRPRoutes = new ol.layer.Group({
                                layers: [lyr_WesternPangasinan_3,lyr_EasternPangasinan_4,lyr_CentraltoWesternPangasinan_5,lyr_CentraltoEastern_6,lyr_CentralPangasinan_7,],
                                fold: 'open',
                                title: 'LPTRP Routes'});

lyr_OpenStreetMap_0.setVisible(true);lyr_PangasinanProvincialBoundary_1.setVisible(true);lyr_EVBRTProposedRoutes_2.setVisible(true);lyr_WesternPangasinan_3.setVisible(true);lyr_EasternPangasinan_4.setVisible(true);lyr_CentraltoWesternPangasinan_5.setVisible(true);lyr_CentraltoEastern_6.setVisible(true);lyr_CentralPangasinan_7.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_PangasinanProvincialBoundary_1,lyr_EVBRTProposedRoutes_2,group_LPTRPRoutes];
lyr_PangasinanProvincialBoundary_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Reg_Code': 'Reg_Code', 'Reg_Name': 'Reg_Name', 'Pro_Code': 'Pro_Code', 'Pro_Name': 'Pro_Name', 'Mun_Code': 'Mun_Code', 'Mun_Name': 'Mun_Name', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_EVBRTProposedRoutes_2.set('fieldAliases', {'DISTANCE': 'DISTANCE', 'LENGTH_KM': 'LENGTH_KM', 'Route Name': 'Route Name', });
lyr_WesternPangasinan_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_EasternPangasinan_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_CentraltoWesternPangasinan_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_CentraltoEastern_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_CentralPangasinan_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_PangasinanProvincialBoundary_1.set('fieldImages', {'OBJECTID': 'Range', 'Reg_Code': 'TextEdit', 'Reg_Name': 'TextEdit', 'Pro_Code': 'TextEdit', 'Pro_Name': 'TextEdit', 'Mun_Code': 'TextEdit', 'Mun_Name': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_EVBRTProposedRoutes_2.set('fieldImages', {'DISTANCE': 'TextEdit', 'LENGTH_KM': 'TextEdit', 'Route Name': 'TextEdit', });
lyr_WesternPangasinan_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_EasternPangasinan_4.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_CentraltoWesternPangasinan_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_CentraltoEastern_6.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_CentralPangasinan_7.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_PangasinanProvincialBoundary_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Reg_Code': 'hidden field', 'Reg_Name': 'hidden field', 'Pro_Code': 'hidden field', 'Pro_Name': 'hidden field', 'Mun_Code': 'hidden field', 'Mun_Name': 'inline label - visible with data', 'Shape_Length': 'hidden field', 'Shape_Area': 'hidden field', });
lyr_EVBRTProposedRoutes_2.set('fieldLabels', {'DISTANCE': 'hidden field', 'LENGTH_KM': 'inline label - always visible', 'Route Name': 'header label - always visible', });
lyr_WesternPangasinan_3.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_EasternPangasinan_4.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_CentraltoWesternPangasinan_5.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_CentraltoEastern_6.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_CentralPangasinan_7.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - always visible', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'inline label - visible with data', 'icon': 'hidden field', });
lyr_CentralPangasinan_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});