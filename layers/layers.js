var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_percentage_1 = new ol.format.GeoJSON();
var features_percentage_1 = format_percentage_1.readFeatures(json_percentage_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_percentage_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_percentage_1.addFeatures(features_percentage_1);
var lyr_percentage_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_percentage_1, 
                style: style_percentage_1,
                popuplayertitle: 'percentage',
                interactive: true,
    title: 'percentage<br />\
    <img src="styles/legend/percentage_1_0.png" /> 0 - 1<br />\
    <img src="styles/legend/percentage_1_1.png" /> 1 - 2<br />\
    <img src="styles/legend/percentage_1_2.png" /> 2 - 3<br />\
    <img src="styles/legend/percentage_1_3.png" /> 3 - 4<br />\
    <img src="styles/legend/percentage_1_4.png" /> 4 - 5<br />\
    <img src="styles/legend/percentage_1_5.png" /> 5 - 6<br />\
    <img src="styles/legend/percentage_1_6.png" /> 6 - 7<br />\
    <img src="styles/legend/percentage_1_7.png" /> 7 - 8<br />\
    <img src="styles/legend/percentage_1_8.png" /> 8 - 9<br />\
    <img src="styles/legend/percentage_1_9.png" /> 9 - 10<br />\
    <img src="styles/legend/percentage_1_10.png" /> 10 - 11<br />\
    <img src="styles/legend/percentage_1_11.png" /> 11 - 12<br />\
    <img src="styles/legend/percentage_1_12.png" /> 12 - 13<br />\
    <img src="styles/legend/percentage_1_13.png" /> 13 - 14<br />\
    <img src="styles/legend/percentage_1_14.png" /> 14 - 15<br />\
    <img src="styles/legend/percentage_1_15.png" /> 15 - 16<br />\
    <img src="styles/legend/percentage_1_16.png" /> 16 - 17<br />\
    <img src="styles/legend/percentage_1_17.png" /> 17 - 18<br />\
    <img src="styles/legend/percentage_1_18.png" /> 18 - 19<br />\
    <img src="styles/legend/percentage_1_19.png" /> 19 - 20<br />\
    <img src="styles/legend/percentage_1_20.png" /> 20 - 21<br />\
    <img src="styles/legend/percentage_1_21.png" /> 21 - 22<br />\
    <img src="styles/legend/percentage_1_22.png" /> 22 - 23<br />\
    <img src="styles/legend/percentage_1_23.png" /> 23 - 24<br />\
    <img src="styles/legend/percentage_1_24.png" /> 24 - 25<br />\
    <img src="styles/legend/percentage_1_25.png" /> 25 - 26<br />\
    <img src="styles/legend/percentage_1_26.png" /> 26 - 27<br />\
    <img src="styles/legend/percentage_1_27.png" /> 27 - 28<br />\
    <img src="styles/legend/percentage_1_28.png" /> 28 - 29<br />\
    <img src="styles/legend/percentage_1_29.png" /> 29 - 30<br />\
    <img src="styles/legend/percentage_1_30.png" /> 30 - 31<br />\
    <img src="styles/legend/percentage_1_31.png" /> 31 - 32<br />\
    <img src="styles/legend/percentage_1_32.png" /> 32 - 33<br />\
    <img src="styles/legend/percentage_1_33.png" /> 33 - 34<br />\
    <img src="styles/legend/percentage_1_34.png" /> 34 - 35<br />\
    <img src="styles/legend/percentage_1_35.png" /> 35 - 36<br />\
    <img src="styles/legend/percentage_1_36.png" /> 36 - 37<br />\
    <img src="styles/legend/percentage_1_37.png" /> 37 - 38<br />\
    <img src="styles/legend/percentage_1_38.png" /> 38 - 39<br />\
    <img src="styles/legend/percentage_1_39.png" /> 39 - 40<br />\
    <img src="styles/legend/percentage_1_40.png" /> 40 - 41<br />\
    <img src="styles/legend/percentage_1_41.png" /> 41 - 42<br />\
    <img src="styles/legend/percentage_1_42.png" /> 42 - 43<br />\
    <img src="styles/legend/percentage_1_43.png" /> 43 - 44<br />\
    <img src="styles/legend/percentage_1_44.png" /> 44 - 45<br />\
    <img src="styles/legend/percentage_1_45.png" /> 45 - 46<br />\
    <img src="styles/legend/percentage_1_46.png" /> 46 - 47<br />\
    <img src="styles/legend/percentage_1_47.png" /> 47 - 48<br />\
    <img src="styles/legend/percentage_1_48.png" /> 48 - 49<br />\
    <img src="styles/legend/percentage_1_49.png" /> 49 - 50<br />\
    <img src="styles/legend/percentage_1_50.png" /> 50 - 51<br />\
    <img src="styles/legend/percentage_1_51.png" /> 51 - 52<br />\
    <img src="styles/legend/percentage_1_52.png" /> 52 - 53<br />\
    <img src="styles/legend/percentage_1_53.png" /> 53 - 54<br />\
    <img src="styles/legend/percentage_1_54.png" /> 54 - 55<br />\
    <img src="styles/legend/percentage_1_55.png" /> 55 - 56<br />\
    <img src="styles/legend/percentage_1_56.png" /> 56 - 57<br />\
    <img src="styles/legend/percentage_1_57.png" /> 57 - 58<br />\
    <img src="styles/legend/percentage_1_58.png" /> 58 - 59<br />\
    <img src="styles/legend/percentage_1_59.png" /> 59 - 60<br />\
    <img src="styles/legend/percentage_1_60.png" /> 60 - 61<br />\
    <img src="styles/legend/percentage_1_61.png" /> 61 - 62<br />\
    <img src="styles/legend/percentage_1_62.png" /> 62 - 63<br />\
    <img src="styles/legend/percentage_1_63.png" /> 63 - 64<br />\
    <img src="styles/legend/percentage_1_64.png" /> 64 - 65<br />\
    <img src="styles/legend/percentage_1_65.png" /> 65 - 66<br />\
    <img src="styles/legend/percentage_1_66.png" /> 66 - 67<br />\
    <img src="styles/legend/percentage_1_67.png" /> 67 - 68<br />\
    <img src="styles/legend/percentage_1_68.png" /> 68 - 69<br />\
    <img src="styles/legend/percentage_1_69.png" /> 69 - 70<br />\
    <img src="styles/legend/percentage_1_70.png" /> 70 - 71<br />\
    <img src="styles/legend/percentage_1_71.png" /> 71 - 72<br />\
    <img src="styles/legend/percentage_1_72.png" /> 72 - 73<br />\
    <img src="styles/legend/percentage_1_73.png" /> 73 - 74<br />\
    <img src="styles/legend/percentage_1_74.png" /> 74 - 75<br />\
    <img src="styles/legend/percentage_1_75.png" /> 75 - 76<br />\
    <img src="styles/legend/percentage_1_76.png" /> 76 - 77<br />\
    <img src="styles/legend/percentage_1_77.png" /> 77 - 78<br />\
    <img src="styles/legend/percentage_1_78.png" /> 78 - 79<br />\
    <img src="styles/legend/percentage_1_79.png" /> 79 - 80<br />\
    <img src="styles/legend/percentage_1_80.png" /> 80 - 81<br />\
    <img src="styles/legend/percentage_1_81.png" /> 81 - 82<br />\
    <img src="styles/legend/percentage_1_82.png" /> 82 - 83<br />\
    <img src="styles/legend/percentage_1_83.png" /> 83 - 84<br />\
    <img src="styles/legend/percentage_1_84.png" /> 84 - 85<br />\
    <img src="styles/legend/percentage_1_85.png" /> 85 - 86<br />\
    <img src="styles/legend/percentage_1_86.png" /> 86 - 87<br />\
    <img src="styles/legend/percentage_1_87.png" /> 87 - 88<br />\
    <img src="styles/legend/percentage_1_88.png" /> 88 - 89<br />\
    <img src="styles/legend/percentage_1_89.png" /> 89 - 90<br />\
    <img src="styles/legend/percentage_1_90.png" /> 90 - 91<br />\
    <img src="styles/legend/percentage_1_91.png" /> 91 - 92<br />\
    <img src="styles/legend/percentage_1_92.png" /> 92 - 93<br />\
    <img src="styles/legend/percentage_1_93.png" /> 93 - 94<br />\
    <img src="styles/legend/percentage_1_94.png" /> 94 - 95<br />\
    <img src="styles/legend/percentage_1_95.png" /> 95 - 96<br />\
    <img src="styles/legend/percentage_1_96.png" /> 96 - 97<br />\
    <img src="styles/legend/percentage_1_97.png" /> 97 - 98<br />\
    <img src="styles/legend/percentage_1_98.png" /> 98 - 99<br />\
    <img src="styles/legend/percentage_1_99.png" /> 99 - 100<br />' });
var format_Klasifikasi_sls_2 = new ol.format.GeoJSON();
var features_Klasifikasi_sls_2 = format_Klasifikasi_sls_2.readFeatures(json_Klasifikasi_sls_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Klasifikasi_sls_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Klasifikasi_sls_2.addFeatures(features_Klasifikasi_sls_2);
var lyr_Klasifikasi_sls_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Klasifikasi_sls_2, 
                style: style_Klasifikasi_sls_2,
                popuplayertitle: 'Klasifikasi_sls',
                interactive: true,
    title: 'Klasifikasi_sls<br />\
    <img src="styles/legend/Klasifikasi_sls_2_0.png" /> Water<br />\
    <img src="styles/legend/Klasifikasi_sls_2_1.png" /> Vegetation/Non Building<br />\
    <img src="styles/legend/Klasifikasi_sls_2_2.png" /> Slum Building<br />\
    <img src="styles/legend/Klasifikasi_sls_2_3.png" /> Non Slum Building<br />' });
var format_BatasKelurahan_3 = new ol.format.GeoJSON();
var features_BatasKelurahan_3 = format_BatasKelurahan_3.readFeatures(json_BatasKelurahan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKelurahan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKelurahan_3.addFeatures(features_BatasKelurahan_3);
var lyr_BatasKelurahan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKelurahan_3, 
                style: style_BatasKelurahan_3,
                popuplayertitle: 'Batas Kelurahan',
                interactive: true,
                title: '<img src="styles/legend/BatasKelurahan_3.png" /> Batas Kelurahan'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_percentage_1.setVisible(true);lyr_Klasifikasi_sls_2.setVisible(true);lyr_BatasKelurahan_3.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_percentage_1,lyr_Klasifikasi_sls_2,lyr_BatasKelurahan_3];
lyr_percentage_1.set('fieldAliases', {'kk': 'kk', 'gid': 'gid', 'ikn': 'ikn', 'bstt': 'bstt', 'luas': 'luas', 'bsbtt': 'bsbtt', 'idsls': 'idsls', 'kdkab': 'kdkab', 'kdkec': 'kdkec', 'kdsls': 'kdsls', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmsls': 'nmsls', 'bstt_k': 'bstt_k', 'kddesa': 'kddesa', 'kdprov': 'kdprov', 'khusus': 'khusus', 'muatan': 'muatan', 'nmdesa': 'nmdesa', 'nmprov': 'nmprov', 'posisi': 'posisi', 'rw_dki': 'rw_dki', 'segmen': 'segmen', 'sumber': 'sumber', 'dom_sls': 'dom_sls', 'periode': 'periode', 'tingkat': 'tingkat', 'idsubsls': 'idsubsls', 'kdsubsls': 'kdsubsls', 'nm_gedung': 'nm_gedung', 'wil_campur': 'wil_campur', 'layer': 'layer', 'path': 'path', 'HISTO_0': 'HISTO_0', 'HISTO_1': 'HISTO_1', 'HISTO_2': 'HISTO_2', 'HISTO_3': 'HISTO_3', 'pct_slum_vs_non': 'pct_slum_vs_non', 'Percentage of Slum (Building Only)': 'Percentage of Slum (Building Only)', });
lyr_Klasifikasi_sls_2.set('fieldAliases', {'kk': 'kk', 'gid': 'gid', 'ikn': 'ikn', 'bstt': 'bstt', 'luas': 'luas', 'bsbtt': 'bsbtt', 'idsls': 'idsls', 'kdkab': 'kdkab', 'kdkec': 'kdkec', 'kdsls': 'kdsls', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmsls': 'nmsls', 'bstt_k': 'bstt_k', 'kddesa': 'kddesa', 'kdprov': 'kdprov', 'khusus': 'khusus', 'muatan': 'muatan', 'nmdesa': 'nmdesa', 'nmprov': 'nmprov', 'posisi': 'posisi', 'rw_dki': 'rw_dki', 'segmen': 'segmen', 'sumber': 'sumber', 'dom_sls': 'dom_sls', 'periode': 'periode', 'tingkat': 'tingkat', 'idsubsls': 'idsubsls', 'kdsubsls': 'kdsubsls', 'nm_gedung': 'nm_gedung', 'wil_campur': 'wil_campur', 'layer': 'layer', 'path': 'path', '_count': '_count', '_sum': '_sum', '_mean': '_mean', '_majority': '_majority', 'Class Majority': 'Class Majority', });
lyr_BatasKelurahan_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_percentage_1.set('fieldImages', {'kk': 'TextEdit', 'gid': 'Range', 'ikn': 'Range', 'bstt': 'TextEdit', 'luas': 'TextEdit', 'bsbtt': 'TextEdit', 'idsls': 'TextEdit', 'kdkab': 'TextEdit', 'kdkec': 'TextEdit', 'kdsls': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmsls': 'TextEdit', 'bstt_k': 'TextEdit', 'kddesa': 'TextEdit', 'kdprov': 'TextEdit', 'khusus': 'TextEdit', 'muatan': 'TextEdit', 'nmdesa': 'TextEdit', 'nmprov': 'TextEdit', 'posisi': 'TextEdit', 'rw_dki': 'TextEdit', 'segmen': 'TextEdit', 'sumber': 'TextEdit', 'dom_sls': 'TextEdit', 'periode': 'TextEdit', 'tingkat': 'TextEdit', 'idsubsls': 'TextEdit', 'kdsubsls': 'TextEdit', 'nm_gedung': 'TextEdit', 'wil_campur': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'HISTO_0': 'TextEdit', 'HISTO_1': 'TextEdit', 'HISTO_2': 'TextEdit', 'HISTO_3': 'TextEdit', 'pct_slum_vs_non': 'TextEdit', 'Percentage of Slum (Building Only)': '', });
lyr_Klasifikasi_sls_2.set('fieldImages', {'kk': 'TextEdit', 'gid': 'Range', 'ikn': 'Range', 'bstt': 'TextEdit', 'luas': 'TextEdit', 'bsbtt': 'TextEdit', 'idsls': 'TextEdit', 'kdkab': 'TextEdit', 'kdkec': 'TextEdit', 'kdsls': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmsls': 'TextEdit', 'bstt_k': 'TextEdit', 'kddesa': 'TextEdit', 'kdprov': 'TextEdit', 'khusus': 'TextEdit', 'muatan': 'TextEdit', 'nmdesa': 'TextEdit', 'nmprov': 'TextEdit', 'posisi': 'TextEdit', 'rw_dki': 'TextEdit', 'segmen': 'TextEdit', 'sumber': 'TextEdit', 'dom_sls': 'TextEdit', 'periode': 'TextEdit', 'tingkat': 'TextEdit', 'idsubsls': 'TextEdit', 'kdsubsls': 'TextEdit', 'nm_gedung': 'TextEdit', 'wil_campur': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', '_count': 'TextEdit', '_sum': 'TextEdit', '_mean': 'TextEdit', '_majority': 'TextEdit', 'Class Majority': '', });
lyr_BatasKelurahan_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'LUAS': 'TextEdit', });
lyr_percentage_1.set('fieldLabels', {'kk': 'hidden field', 'gid': 'hidden field', 'ikn': 'hidden field', 'bstt': 'hidden field', 'luas': 'hidden field', 'bsbtt': 'hidden field', 'idsls': 'hidden field', 'kdkab': 'hidden field', 'kdkec': 'hidden field', 'kdsls': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmsls': 'inline label - visible with data', 'bstt_k': 'hidden field', 'kddesa': 'hidden field', 'kdprov': 'hidden field', 'khusus': 'hidden field', 'muatan': 'hidden field', 'nmdesa': 'hidden field', 'nmprov': 'hidden field', 'posisi': 'hidden field', 'rw_dki': 'hidden field', 'segmen': 'hidden field', 'sumber': 'hidden field', 'dom_sls': 'hidden field', 'periode': 'hidden field', 'tingkat': 'hidden field', 'idsubsls': 'hidden field', 'kdsubsls': 'hidden field', 'nm_gedung': 'hidden field', 'wil_campur': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'HISTO_0': 'hidden field', 'HISTO_1': 'hidden field', 'HISTO_2': 'hidden field', 'HISTO_3': 'hidden field', 'pct_slum_vs_non': 'hidden field', 'Percentage of Slum (Building Only)': 'inline label - visible with data', });
lyr_Klasifikasi_sls_2.set('fieldLabels', {'kk': 'hidden field', 'gid': 'hidden field', 'ikn': 'hidden field', 'bstt': 'hidden field', 'luas': 'hidden field', 'bsbtt': 'hidden field', 'idsls': 'hidden field', 'kdkab': 'hidden field', 'kdkec': 'hidden field', 'kdsls': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmsls': 'inline label - visible with data', 'bstt_k': 'hidden field', 'kddesa': 'hidden field', 'kdprov': 'hidden field', 'khusus': 'hidden field', 'muatan': 'hidden field', 'nmdesa': 'hidden field', 'nmprov': 'hidden field', 'posisi': 'hidden field', 'rw_dki': 'hidden field', 'segmen': 'hidden field', 'sumber': 'hidden field', 'dom_sls': 'hidden field', 'periode': 'hidden field', 'tingkat': 'hidden field', 'idsubsls': 'hidden field', 'kdsubsls': 'hidden field', 'nm_gedung': 'hidden field', 'wil_campur': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', '_count': 'hidden field', '_sum': 'hidden field', '_mean': 'hidden field', '_majority': 'hidden field', 'Class Majority': 'inline label - always visible', });
lyr_BatasKelurahan_3.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NAMOBJ': 'hidden field', 'FCODE': 'hidden field', 'REMARK': 'hidden field', 'METADATA': 'hidden field', 'SRS_ID': 'hidden field', 'KDBBPS': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDPBPS': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMPR': 'hidden field', 'WIADKC': 'hidden field', 'WIADKK': 'hidden field', 'WIADPR': 'hidden field', 'WIADKD': 'hidden field', 'UUPP': 'hidden field', 'LUAS': 'hidden field', });
lyr_BatasKelurahan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});