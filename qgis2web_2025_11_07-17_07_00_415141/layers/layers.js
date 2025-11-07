var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_garden0011_1 = new ol.format.GeoJSON();
var features_garden0011_1 = format_garden0011_1.readFeatures(json_garden0011_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_garden0011_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_garden0011_1.addFeatures(features_garden0011_1);
var lyr_garden0011_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_garden0011_1, 
                style: style_garden0011_1,
                popuplayertitle: 'garden001 (1)',
                interactive: true,
                title: '<img src="styles/legend/garden0011_1.png" /> garden001 (1)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_garden0011_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_garden0011_1];
lyr_garden0011_1.set('fieldAliases', {'ลำดับ': 'ลำดับ', 'จังหวัด': 'จังหวัด', 'อำเภอ': 'อำเภอ', 'อปท.': 'อปท.', 'ชื่อสถานที่': 'ชื่อสถานที่', 'ประเภทสถานที่': 'ประเภทสถานที่', 'ชนิดกีฬา': 'ชนิดกีฬา', 'ปีที่เปิดให้บริการ': 'ปีที่เปิดให้บริการ', 'ละติจูด': 'ละติจูด', 'ลองจิจูด': 'ลองจิจูด', 'ขนาดพื้นที่': 'ขนาดพื้นที่', });
lyr_garden0011_1.set('fieldImages', {'ลำดับ': '', 'จังหวัด': '', 'อำเภอ': '', 'อปท.': '', 'ชื่อสถานที่': '', 'ประเภทสถานที่': '', 'ชนิดกีฬา': '', 'ปีที่เปิดให้บริการ': '', 'ละติจูด': '', 'ลองจิจูด': '', 'ขนาดพื้นที่': '', });
lyr_garden0011_1.set('fieldLabels', {'ลำดับ': 'no label', 'จังหวัด': 'no label', 'อำเภอ': 'no label', 'อปท.': 'no label', 'ชื่อสถานที่': 'no label', 'ประเภทสถานที่': 'no label', 'ชนิดกีฬา': 'no label', 'ปีที่เปิดให้บริการ': 'no label', 'ละติจูด': 'no label', 'ลองจิจูด': 'no label', 'ขนาดพื้นที่': 'no label', });
lyr_garden0011_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});