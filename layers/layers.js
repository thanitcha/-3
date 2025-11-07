var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ut_67_101035_1 = new ol.format.GeoJSON();
var features_ut_67_101035_1 = format_ut_67_101035_1.readFeatures(json_ut_67_101035_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ut_67_101035_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ut_67_101035_1.addFeatures(features_ut_67_101035_1);
var lyr_ut_67_101035_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ut_67_101035_1, 
                style: style_ut_67_101035_1,
                popuplayertitle: 'ut_67_101035',
                interactive: true,
                title: '<img src="styles/legend/ut_67_101035_1.png" /> ut_67_101035'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_ut_67_101035_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_ut_67_101035_1];
lyr_ut_67_101035_1.set('fieldAliases', {'รายการ': 'รายการ', 'แหล่งท่องเที่ยว': 'แหล่งท่องเที่ยว', 'ประเภท': 'ประเภท', 'ตำบล': 'ตำบล', 'อำเภอ': 'อำเภอ', 'จังหวัด': 'จังหวัด', 'La': 'La', 'Long': 'Long', 'URL Google Map': 'URL Google Map', });
lyr_ut_67_101035_1.set('fieldImages', {'รายการ': '', 'แหล่งท่องเที่ยว': '', 'ประเภท': '', 'ตำบล': '', 'อำเภอ': '', 'จังหวัด': '', 'La': '', 'Long': '', 'URL Google Map': '', });
lyr_ut_67_101035_1.set('fieldLabels', {'รายการ': 'no label', 'แหล่งท่องเที่ยว': 'no label', 'ประเภท': 'no label', 'ตำบล': 'no label', 'อำเภอ': 'no label', 'จังหวัด': 'no label', 'La': 'no label', 'Long': 'no label', 'URL Google Map': 'no label', });
lyr_ut_67_101035_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});