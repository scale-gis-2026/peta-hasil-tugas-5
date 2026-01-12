var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_KELSCALENEW1_1 = new ol.format.GeoJSON();
var features_KELSCALENEW1_1 = format_KELSCALENEW1_1.readFeatures(json_KELSCALENEW1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KELSCALENEW1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KELSCALENEW1_1.addFeatures(features_KELSCALENEW1_1);
var lyr_KELSCALENEW1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KELSCALENEW1_1, 
                style: style_KELSCALENEW1_1,
                popuplayertitle: 'KEL.SCALE NEW (1)',
                interactive: true,
                title: '<img src="styles/legend/KELSCALENEW1_1.png" /> KEL.SCALE NEW (1)'
            });
var format_TITIKKOORDINAT_2 = new ol.format.GeoJSON();
var features_TITIKKOORDINAT_2 = format_TITIKKOORDINAT_2.readFeatures(json_TITIKKOORDINAT_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TITIKKOORDINAT_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TITIKKOORDINAT_2.addFeatures(features_TITIKKOORDINAT_2);
var lyr_TITIKKOORDINAT_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TITIKKOORDINAT_2, 
                style: style_TITIKKOORDINAT_2,
                popuplayertitle: 'TITIK KOORDINAT',
                interactive: true,
                title: '<img src="styles/legend/TITIKKOORDINAT_2.png" /> TITIK KOORDINAT'
            });
var format_jalan_3 = new ol.format.GeoJSON();
var features_jalan_3 = format_jalan_3.readFeatures(json_jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_3.addFeatures(features_jalan_3);
var lyr_jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_3, 
                style: style_jalan_3,
                popuplayertitle: 'jalan',
                interactive: true,
                title: '<img src="styles/legend/jalan_3.png" /> jalan'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_KELSCALENEW1_1.setVisible(true);lyr_TITIKKOORDINAT_2.setVisible(true);lyr_jalan_3.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_KELSCALENEW1_1,lyr_TITIKKOORDINAT_2,lyr_jalan_3];
lyr_DesaIndonesia_0.set('fieldAliases', {'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', });
lyr_KELSCALENEW1_1.set('fieldAliases', {'field_1': 'field_1', 'field_2': 'field_2', 'field_3': 'field_3', 'field_4': 'field_4', 'field_5': 'field_5', });
lyr_TITIKKOORDINAT_2.set('fieldAliases', {'field_1': 'field_1', 'field_2': 'field_2', 'field_3': 'field_3', 'field_4': 'field_4', 'field_5': 'field_5', 'foto': 'foto', });
lyr_jalan_3.set('fieldAliases', {'id': 'id', });
lyr_DesaIndonesia_0.set('fieldImages', {'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', });
lyr_KELSCALENEW1_1.set('fieldImages', {'field_1': '', 'field_2': '', 'field_3': '', 'field_4': '', 'field_5': '', });
lyr_TITIKKOORDINAT_2.set('fieldImages', {'field_1': 'TextEdit', 'field_2': 'TextEdit', 'field_3': 'TextEdit', 'field_4': 'TextEdit', 'field_5': 'TextEdit', 'foto': 'ExternalResource', });
lyr_jalan_3.set('fieldImages', {'id': 'TextEdit', });
lyr_DesaIndonesia_0.set('fieldLabels', {'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', });
lyr_KELSCALENEW1_1.set('fieldLabels', {'field_1': 'no label', 'field_2': 'no label', 'field_3': 'no label', 'field_4': 'no label', 'field_5': 'no label', });
lyr_TITIKKOORDINAT_2.set('fieldLabels', {'field_1': 'no label', 'field_2': 'no label', 'field_3': 'no label', 'field_4': 'no label', 'field_5': 'no label', 'foto': 'no label', });
lyr_jalan_3.set('fieldLabels', {'id': 'no label', });
lyr_jalan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});