var wms_layers = [];

var format_ADM_ADM_2_0 = new ol.format.GeoJSON();
var features_ADM_ADM_2_0 = format_ADM_ADM_2_0.readFeatures(json_ADM_ADM_2_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADM_ADM_2_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADM_ADM_2_0.addFeatures(features_ADM_ADM_2_0);
var lyr_ADM_ADM_2_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADM_ADM_2_0, 
                style: style_ADM_ADM_2_0,
                popuplayertitle: 'ADM_ADM_2',
                interactive: true,
                title: '<img src="styles/legend/ADM_ADM_2_0.png" /> ADM_ADM_2'
            });
var format_ADM_ADM_2_1 = new ol.format.GeoJSON();
var features_ADM_ADM_2_1 = format_ADM_ADM_2_1.readFeatures(json_ADM_ADM_2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADM_ADM_2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADM_ADM_2_1.addFeatures(features_ADM_ADM_2_1);
var lyr_ADM_ADM_2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADM_ADM_2_1, 
                style: style_ADM_ADM_2_1,
                popuplayertitle: 'ADM_ADM_2',
                interactive: true,
    title: 'ADM_ADM_2<br />\
    <img src="styles/legend/ADM_ADM_2_1_0.png" /> Bantul<br />\
    <img src="styles/legend/ADM_ADM_2_1_1.png" /> Gunung Kidul<br />\
    <img src="styles/legend/ADM_ADM_2_1_2.png" /> Kota Yogyakarta<br />\
    <img src="styles/legend/ADM_ADM_2_1_3.png" /> Kulon Progo<br />\
    <img src="styles/legend/ADM_ADM_2_1_4.png" /> Sleman<br />\
    <img src="styles/legend/ADM_ADM_2_1_5.png" /> <br />' });
var format_Data_Wisata_Jogja_Fixed_2 = new ol.format.GeoJSON();
var features_Data_Wisata_Jogja_Fixed_2 = format_Data_Wisata_Jogja_Fixed_2.readFeatures(json_Data_Wisata_Jogja_Fixed_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Data_Wisata_Jogja_Fixed_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Data_Wisata_Jogja_Fixed_2.addFeatures(features_Data_Wisata_Jogja_Fixed_2);
var lyr_Data_Wisata_Jogja_Fixed_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Data_Wisata_Jogja_Fixed_2, 
                style: style_Data_Wisata_Jogja_Fixed_2,
                popuplayertitle: 'Data_Wisata_Jogja_Fixed',
                interactive: true,
                title: '<img src="styles/legend/Data_Wisata_Jogja_Fixed_2.png" /> Data_Wisata_Jogja_Fixed'
            });
var format_Tempat_Oleh_Oleh_Jogja_3 = new ol.format.GeoJSON();
var features_Tempat_Oleh_Oleh_Jogja_3 = format_Tempat_Oleh_Oleh_Jogja_3.readFeatures(json_Tempat_Oleh_Oleh_Jogja_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tempat_Oleh_Oleh_Jogja_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tempat_Oleh_Oleh_Jogja_3.addFeatures(features_Tempat_Oleh_Oleh_Jogja_3);
var lyr_Tempat_Oleh_Oleh_Jogja_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tempat_Oleh_Oleh_Jogja_3, 
                style: style_Tempat_Oleh_Oleh_Jogja_3,
                popuplayertitle: 'Tempat_Oleh_Oleh_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Tempat_Oleh_Oleh_Jogja_3.png" /> Tempat_Oleh_Oleh_Jogja'
            });
var format_Wisata_Kuliner_Jogja_4 = new ol.format.GeoJSON();
var features_Wisata_Kuliner_Jogja_4 = format_Wisata_Kuliner_Jogja_4.readFeatures(json_Wisata_Kuliner_Jogja_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wisata_Kuliner_Jogja_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wisata_Kuliner_Jogja_4.addFeatures(features_Wisata_Kuliner_Jogja_4);
var lyr_Wisata_Kuliner_Jogja_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wisata_Kuliner_Jogja_4, 
                style: style_Wisata_Kuliner_Jogja_4,
                popuplayertitle: 'Wisata_Kuliner_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Wisata_Kuliner_Jogja_4.png" /> Wisata_Kuliner_Jogja'
            });
var format_Data_Hotel_Jogja_5 = new ol.format.GeoJSON();
var features_Data_Hotel_Jogja_5 = format_Data_Hotel_Jogja_5.readFeatures(json_Data_Hotel_Jogja_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Data_Hotel_Jogja_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Data_Hotel_Jogja_5.addFeatures(features_Data_Hotel_Jogja_5);
var lyr_Data_Hotel_Jogja_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Data_Hotel_Jogja_5, 
                style: style_Data_Hotel_Jogja_5,
                popuplayertitle: 'Data_Hotel_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Data_Hotel_Jogja_5.png" /> Data_Hotel_Jogja'
            });
var format_Fasilitas_Transportasi_Jogja_6 = new ol.format.GeoJSON();
var features_Fasilitas_Transportasi_Jogja_6 = format_Fasilitas_Transportasi_Jogja_6.readFeatures(json_Fasilitas_Transportasi_Jogja_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fasilitas_Transportasi_Jogja_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fasilitas_Transportasi_Jogja_6.addFeatures(features_Fasilitas_Transportasi_Jogja_6);
var lyr_Fasilitas_Transportasi_Jogja_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fasilitas_Transportasi_Jogja_6, 
                style: style_Fasilitas_Transportasi_Jogja_6,
                popuplayertitle: 'Fasilitas_Transportasi_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Fasilitas_Transportasi_Jogja_6.png" /> Fasilitas_Transportasi_Jogja'
            });
var format_Desa_Wisata_Jogja_7 = new ol.format.GeoJSON();
var features_Desa_Wisata_Jogja_7 = format_Desa_Wisata_Jogja_7.readFeatures(json_Desa_Wisata_Jogja_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Desa_Wisata_Jogja_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Desa_Wisata_Jogja_7.addFeatures(features_Desa_Wisata_Jogja_7);
var lyr_Desa_Wisata_Jogja_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Desa_Wisata_Jogja_7, 
                style: style_Desa_Wisata_Jogja_7,
                popuplayertitle: 'Desa_Wisata_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Desa_Wisata_Jogja_7.png" /> Desa_Wisata_Jogja'
            });
var format_Situs_Sejarah_Jogja_8 = new ol.format.GeoJSON();
var features_Situs_Sejarah_Jogja_8 = format_Situs_Sejarah_Jogja_8.readFeatures(json_Situs_Sejarah_Jogja_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Situs_Sejarah_Jogja_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Situs_Sejarah_Jogja_8.addFeatures(features_Situs_Sejarah_Jogja_8);
var lyr_Situs_Sejarah_Jogja_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Situs_Sejarah_Jogja_8, 
                style: style_Situs_Sejarah_Jogja_8,
                popuplayertitle: 'Situs_Sejarah_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Situs_Sejarah_Jogja_8.png" /> Situs_Sejarah_Jogja'
            });
var format_Wisata_Religi_Jogja_9 = new ol.format.GeoJSON();
var features_Wisata_Religi_Jogja_9 = format_Wisata_Religi_Jogja_9.readFeatures(json_Wisata_Religi_Jogja_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wisata_Religi_Jogja_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wisata_Religi_Jogja_9.addFeatures(features_Wisata_Religi_Jogja_9);
var lyr_Wisata_Religi_Jogja_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wisata_Religi_Jogja_9, 
                style: style_Wisata_Religi_Jogja_9,
                popuplayertitle: 'Wisata_Religi_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Wisata_Religi_Jogja_9.png" /> Wisata_Religi_Jogja'
            });
var format_Fasilitas_Umum_Darurat_Jogja_10 = new ol.format.GeoJSON();
var features_Fasilitas_Umum_Darurat_Jogja_10 = format_Fasilitas_Umum_Darurat_Jogja_10.readFeatures(json_Fasilitas_Umum_Darurat_Jogja_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fasilitas_Umum_Darurat_Jogja_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fasilitas_Umum_Darurat_Jogja_10.addFeatures(features_Fasilitas_Umum_Darurat_Jogja_10);
var lyr_Fasilitas_Umum_Darurat_Jogja_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fasilitas_Umum_Darurat_Jogja_10, 
                style: style_Fasilitas_Umum_Darurat_Jogja_10,
                popuplayertitle: 'Fasilitas_Umum_Darurat_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Fasilitas_Umum_Darurat_Jogja_10.png" /> Fasilitas_Umum_Darurat_Jogja'
            });
var format_Pusat_Seni_Budaya_Jogja_11 = new ol.format.GeoJSON();
var features_Pusat_Seni_Budaya_Jogja_11 = format_Pusat_Seni_Budaya_Jogja_11.readFeatures(json_Pusat_Seni_Budaya_Jogja_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pusat_Seni_Budaya_Jogja_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pusat_Seni_Budaya_Jogja_11.addFeatures(features_Pusat_Seni_Budaya_Jogja_11);
var lyr_Pusat_Seni_Budaya_Jogja_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pusat_Seni_Budaya_Jogja_11, 
                style: style_Pusat_Seni_Budaya_Jogja_11,
                popuplayertitle: 'Pusat_Seni_Budaya_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Pusat_Seni_Budaya_Jogja_11.png" /> Pusat_Seni_Budaya_Jogja'
            });
var format_Wisata_Tradisional_Jogja_12 = new ol.format.GeoJSON();
var features_Wisata_Tradisional_Jogja_12 = format_Wisata_Tradisional_Jogja_12.readFeatures(json_Wisata_Tradisional_Jogja_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wisata_Tradisional_Jogja_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wisata_Tradisional_Jogja_12.addFeatures(features_Wisata_Tradisional_Jogja_12);
var lyr_Wisata_Tradisional_Jogja_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wisata_Tradisional_Jogja_12, 
                style: style_Wisata_Tradisional_Jogja_12,
                popuplayertitle: 'Wisata_Tradisional_Jogja',
                interactive: true,
                title: '<img src="styles/legend/Wisata_Tradisional_Jogja_12.png" /> Wisata_Tradisional_Jogja'
            });

lyr_ADM_ADM_2_0.setVisible(true);lyr_ADM_ADM_2_1.setVisible(true);lyr_Data_Wisata_Jogja_Fixed_2.setVisible(true);lyr_Tempat_Oleh_Oleh_Jogja_3.setVisible(true);lyr_Wisata_Kuliner_Jogja_4.setVisible(true);lyr_Data_Hotel_Jogja_5.setVisible(true);lyr_Fasilitas_Transportasi_Jogja_6.setVisible(true);lyr_Desa_Wisata_Jogja_7.setVisible(true);lyr_Situs_Sejarah_Jogja_8.setVisible(true);lyr_Wisata_Religi_Jogja_9.setVisible(true);lyr_Fasilitas_Umum_Darurat_Jogja_10.setVisible(true);lyr_Pusat_Seni_Budaya_Jogja_11.setVisible(true);lyr_Wisata_Tradisional_Jogja_12.setVisible(true);
var layersList = [lyr_ADM_ADM_2_0,lyr_ADM_ADM_2_1,lyr_Data_Wisata_Jogja_Fixed_2,lyr_Tempat_Oleh_Oleh_Jogja_3,lyr_Wisata_Kuliner_Jogja_4,lyr_Data_Hotel_Jogja_5,lyr_Fasilitas_Transportasi_Jogja_6,lyr_Desa_Wisata_Jogja_7,lyr_Situs_Sejarah_Jogja_8,lyr_Wisata_Religi_Jogja_9,lyr_Fasilitas_Umum_Darurat_Jogja_10,lyr_Pusat_Seni_Budaya_Jogja_11,lyr_Wisata_Tradisional_Jogja_12];
lyr_ADM_ADM_2_0.set('fieldAliases', {'fid': 'fid', 'GID_2': 'GID_2', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'NAME_2': 'NAME_2', 'VARNAME_2': 'VARNAME_2', 'NL_NAME_2': 'NL_NAME_2', 'TYPE_2': 'TYPE_2', 'ENGTYPE_2': 'ENGTYPE_2', 'CC_2': 'CC_2', 'HASC_2': 'HASC_2', });
lyr_ADM_ADM_2_1.set('fieldAliases', {'fid': 'fid', 'GID_2': 'GID_2', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'NAME_2': 'NAME_2', 'VARNAME_2': 'VARNAME_2', 'NL_NAME_2': 'NL_NAME_2', 'TYPE_2': 'TYPE_2', 'ENGTYPE_2': 'ENGTYPE_2', 'CC_2': 'CC_2', 'HASC_2': 'HASC_2', });
lyr_Data_Wisata_Jogja_Fixed_2.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Tempat_Oleh_Oleh_Jogja_3.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Wisata_Kuliner_Jogja_4.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Data_Hotel_Jogja_5.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Fasilitas_Transportasi_Jogja_6.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Desa_Wisata_Jogja_7.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Situs_Sejarah_Jogja_8.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Wisata_Religi_Jogja_9.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Fasilitas_Umum_Darurat_Jogja_10.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Pusat_Seni_Budaya_Jogja_11.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_Wisata_Tradisional_Jogja_12.set('fieldAliases', {'id': 'id', 'nama': 'nama', 'kategori': 'kategori', 'kabupaten': 'kabupaten', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_ADM_ADM_2_0.set('fieldImages', {'fid': 'TextEdit', 'GID_2': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'NAME_2': 'TextEdit', 'VARNAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'TYPE_2': 'TextEdit', 'ENGTYPE_2': 'TextEdit', 'CC_2': 'TextEdit', 'HASC_2': 'TextEdit', });
lyr_ADM_ADM_2_1.set('fieldImages', {'fid': 'TextEdit', 'GID_2': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'NAME_2': 'TextEdit', 'VARNAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'TYPE_2': 'TextEdit', 'ENGTYPE_2': 'TextEdit', 'CC_2': 'TextEdit', 'HASC_2': 'TextEdit', });
lyr_Data_Wisata_Jogja_Fixed_2.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Tempat_Oleh_Oleh_Jogja_3.set('fieldImages', {'id': 'Range', 'nama': 'TextEdit', 'kategori': 'TextEdit', 'kabupaten': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr_Wisata_Kuliner_Jogja_4.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Data_Hotel_Jogja_5.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Fasilitas_Transportasi_Jogja_6.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Desa_Wisata_Jogja_7.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Situs_Sejarah_Jogja_8.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Wisata_Religi_Jogja_9.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Fasilitas_Umum_Darurat_Jogja_10.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Pusat_Seni_Budaya_Jogja_11.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_Wisata_Tradisional_Jogja_12.set('fieldImages', {'id': '', 'nama': '', 'kategori': '', 'kabupaten': '', 'latitude': '', 'longitude': '', });
lyr_ADM_ADM_2_0.set('fieldLabels', {'fid': 'no label', 'GID_2': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'NAME_2': 'no label', 'VARNAME_2': 'no label', 'NL_NAME_2': 'no label', 'TYPE_2': 'no label', 'ENGTYPE_2': 'no label', 'CC_2': 'no label', 'HASC_2': 'no label', });
lyr_ADM_ADM_2_1.set('fieldLabels', {'fid': 'no label', 'GID_2': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'NAME_2': 'no label', 'VARNAME_2': 'no label', 'NL_NAME_2': 'no label', 'TYPE_2': 'no label', 'ENGTYPE_2': 'no label', 'CC_2': 'no label', 'HASC_2': 'no label', });
lyr_Data_Wisata_Jogja_Fixed_2.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Tempat_Oleh_Oleh_Jogja_3.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Wisata_Kuliner_Jogja_4.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Data_Hotel_Jogja_5.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Fasilitas_Transportasi_Jogja_6.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Desa_Wisata_Jogja_7.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Situs_Sejarah_Jogja_8.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Wisata_Religi_Jogja_9.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Fasilitas_Umum_Darurat_Jogja_10.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Pusat_Seni_Budaya_Jogja_11.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'no label', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Wisata_Tradisional_Jogja_12.set('fieldLabels', {'id': 'no label', 'nama': 'no label', 'kategori': 'header label - always visible', 'kabupaten': 'no label', 'latitude': 'no label', 'longitude': 'no label', });
lyr_Wisata_Tradisional_Jogja_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});