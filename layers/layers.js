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
    <img src="styles/legend/percentage_1_0.png" /> 0 - 10<br />\
    <img src="styles/legend/percentage_1_1.png" /> 10 - 20<br />\
    <img src="styles/legend/percentage_1_2.png" /> 20 - 30<br />\
    <img src="styles/legend/percentage_1_3.png" /> 30 - 40<br />\
    <img src="styles/legend/percentage_1_4.png" /> 40 - 50<br />\
    <img src="styles/legend/percentage_1_5.png" /> 50 - 60<br />\
    <img src="styles/legend/percentage_1_6.png" /> 60 - 70<br />\
    <img src="styles/legend/percentage_1_7.png" /> 70 - 80<br />\
    <img src="styles/legend/percentage_1_8.png" /> 80 - 90<br />\
    <img src="styles/legend/percentage_1_9.png" /> 90 - 100<br />' });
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
var format_SLSmerged_3 = new ol.format.GeoJSON();
var features_SLSmerged_3 = format_SLSmerged_3.readFeatures(json_SLSmerged_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SLSmerged_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SLSmerged_3.addFeatures(features_SLSmerged_3);
var lyr_SLSmerged_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SLSmerged_3, 
                style: style_SLSmerged_3,
                popuplayertitle: 'SLS-merged',
                interactive: false,
                title: '<img src="styles/legend/SLSmerged_3.png" /> SLS-merged'
            });
var format_BatasKelurahan_4 = new ol.format.GeoJSON();
var features_BatasKelurahan_4 = format_BatasKelurahan_4.readFeatures(json_BatasKelurahan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKelurahan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKelurahan_4.addFeatures(features_BatasKelurahan_4);
var lyr_BatasKelurahan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKelurahan_4, 
                style: style_BatasKelurahan_4,
                popuplayertitle: 'Batas Kelurahan',
                interactive: true,
                title: '<img src="styles/legend/BatasKelurahan_4.png" /> Batas Kelurahan'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_percentage_1.setVisible(true);lyr_Klasifikasi_sls_2.setVisible(true);lyr_SLSmerged_3.setVisible(true);lyr_BatasKelurahan_4.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_percentage_1,lyr_Klasifikasi_sls_2,lyr_SLSmerged_3,lyr_BatasKelurahan_4];
lyr_percentage_1.set('fieldAliases', {'kk': 'kk', 'gid': 'gid', 'ikn': 'ikn', 'bstt': 'bstt', 'luas': 'luas', 'bsbtt': 'bsbtt', 'idsls': 'idsls', 'kdkab': 'kdkab', 'kdkec': 'kdkec', 'kdsls': 'kdsls', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmsls': 'nmsls', 'bstt_k': 'bstt_k', 'kddesa': 'kddesa', 'kdprov': 'kdprov', 'khusus': 'khusus', 'muatan': 'muatan', 'nmdesa': 'nmdesa', 'nmprov': 'nmprov', 'posisi': 'posisi', 'rw_dki': 'rw_dki', 'segmen': 'segmen', 'sumber': 'sumber', 'dom_sls': 'dom_sls', 'periode': 'periode', 'tingkat': 'tingkat', 'idsubsls': 'idsubsls', 'kdsubsls': 'kdsubsls', 'nm_gedung': 'nm_gedung', 'wil_campur': 'wil_campur', 'layer': 'layer', 'path': 'path', 'HISTO_0': 'HISTO_0', 'HISTO_1': 'HISTO_1', 'HISTO_2': 'HISTO_2', 'HISTO_3': 'HISTO_3', 'pct_slum_vs_non': 'pct_slum_vs_non', 'Percentage of Slum (Building Only)': 'Percentage of Slum (Building Only)', });
lyr_Klasifikasi_sls_2.set('fieldAliases', {'kk': 'kk', 'gid': 'gid', 'ikn': 'ikn', 'bstt': 'bstt', 'luas': 'luas', 'bsbtt': 'bsbtt', 'idsls': 'idsls', 'kdkab': 'kdkab', 'kdkec': 'kdkec', 'kdsls': 'kdsls', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmsls': 'nmsls', 'bstt_k': 'bstt_k', 'kddesa': 'kddesa', 'kdprov': 'kdprov', 'khusus': 'khusus', 'muatan': 'muatan', 'nmdesa': 'nmdesa', 'nmprov': 'nmprov', 'posisi': 'posisi', 'rw_dki': 'rw_dki', 'segmen': 'segmen', 'sumber': 'sumber', 'dom_sls': 'dom_sls', 'periode': 'periode', 'tingkat': 'tingkat', 'idsubsls': 'idsubsls', 'kdsubsls': 'kdsubsls', 'nm_gedung': 'nm_gedung', 'wil_campur': 'wil_campur', 'layer': 'layer', 'path': 'path', '_count': '_count', '_sum': '_sum', '_mean': '_mean', '_majority': '_majority', 'Class Majority': 'Class Majority', });
lyr_SLSmerged_3.set('fieldAliases', {'kk': 'kk', 'gid': 'gid', 'ikn': 'ikn', 'bstt': 'bstt', 'luas': 'luas', 'bsbtt': 'bsbtt', 'idsls': 'idsls', 'kdkab': 'kdkab', 'kdkec': 'kdkec', 'kdsls': 'kdsls', 'nmkab': 'nmkab', 'nmkec': 'nmkec', 'nmsls': 'nmsls', 'bstt_k': 'bstt_k', 'kddesa': 'kddesa', 'kdprov': 'kdprov', 'khusus': 'khusus', 'muatan': 'muatan', 'nmdesa': 'nmdesa', 'nmprov': 'nmprov', 'posisi': 'posisi', 'rw_dki': 'rw_dki', 'segmen': 'segmen', 'sumber': 'sumber', 'dom_sls': 'dom_sls', 'periode': 'periode', 'tingkat': 'tingkat', 'idsubsls': 'idsubsls', 'kdsubsls': 'kdsubsls', 'nm_gedung': 'nm_gedung', 'wil_campur': 'wil_campur', 'layer': 'layer', 'path': 'path', });
lyr_BatasKelurahan_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_percentage_1.set('fieldImages', {'kk': 'TextEdit', 'gid': 'Range', 'ikn': 'Range', 'bstt': 'TextEdit', 'luas': 'TextEdit', 'bsbtt': 'TextEdit', 'idsls': 'TextEdit', 'kdkab': 'TextEdit', 'kdkec': 'TextEdit', 'kdsls': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmsls': 'TextEdit', 'bstt_k': 'TextEdit', 'kddesa': 'TextEdit', 'kdprov': 'TextEdit', 'khusus': 'TextEdit', 'muatan': 'TextEdit', 'nmdesa': 'TextEdit', 'nmprov': 'TextEdit', 'posisi': 'TextEdit', 'rw_dki': 'TextEdit', 'segmen': 'TextEdit', 'sumber': 'TextEdit', 'dom_sls': 'TextEdit', 'periode': 'TextEdit', 'tingkat': 'TextEdit', 'idsubsls': 'TextEdit', 'kdsubsls': 'TextEdit', 'nm_gedung': 'TextEdit', 'wil_campur': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'HISTO_0': 'TextEdit', 'HISTO_1': 'TextEdit', 'HISTO_2': 'TextEdit', 'HISTO_3': 'TextEdit', 'pct_slum_vs_non': 'TextEdit', 'Percentage of Slum (Building Only)': 'TextEdit', });
lyr_Klasifikasi_sls_2.set('fieldImages', {'kk': 'TextEdit', 'gid': 'Range', 'ikn': 'Range', 'bstt': 'TextEdit', 'luas': 'TextEdit', 'bsbtt': 'TextEdit', 'idsls': 'TextEdit', 'kdkab': 'TextEdit', 'kdkec': 'TextEdit', 'kdsls': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmsls': 'TextEdit', 'bstt_k': 'TextEdit', 'kddesa': 'TextEdit', 'kdprov': 'TextEdit', 'khusus': 'TextEdit', 'muatan': 'TextEdit', 'nmdesa': 'TextEdit', 'nmprov': 'TextEdit', 'posisi': 'TextEdit', 'rw_dki': 'TextEdit', 'segmen': 'TextEdit', 'sumber': 'TextEdit', 'dom_sls': 'TextEdit', 'periode': 'TextEdit', 'tingkat': 'TextEdit', 'idsubsls': 'TextEdit', 'kdsubsls': 'TextEdit', 'nm_gedung': 'TextEdit', 'wil_campur': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', '_count': 'TextEdit', '_sum': 'TextEdit', '_mean': 'TextEdit', '_majority': 'TextEdit', 'Class Majority': '', });
lyr_SLSmerged_3.set('fieldImages', {'kk': 'TextEdit', 'gid': 'Range', 'ikn': 'Range', 'bstt': 'TextEdit', 'luas': 'TextEdit', 'bsbtt': 'TextEdit', 'idsls': 'TextEdit', 'kdkab': 'TextEdit', 'kdkec': 'TextEdit', 'kdsls': 'TextEdit', 'nmkab': 'TextEdit', 'nmkec': 'TextEdit', 'nmsls': 'TextEdit', 'bstt_k': 'TextEdit', 'kddesa': 'TextEdit', 'kdprov': 'TextEdit', 'khusus': 'TextEdit', 'muatan': 'TextEdit', 'nmdesa': 'TextEdit', 'nmprov': 'TextEdit', 'posisi': 'TextEdit', 'rw_dki': 'TextEdit', 'segmen': 'TextEdit', 'sumber': 'TextEdit', 'dom_sls': 'TextEdit', 'periode': 'TextEdit', 'tingkat': 'TextEdit', 'idsubsls': 'TextEdit', 'kdsubsls': 'TextEdit', 'nm_gedung': 'TextEdit', 'wil_campur': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_BatasKelurahan_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'LUAS': 'TextEdit', });
lyr_percentage_1.set('fieldLabels', {'kk': 'hidden field', 'gid': 'hidden field', 'ikn': 'hidden field', 'bstt': 'hidden field', 'luas': 'hidden field', 'bsbtt': 'hidden field', 'idsls': 'hidden field', 'kdkab': 'hidden field', 'kdkec': 'hidden field', 'kdsls': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmsls': 'inline label - visible with data', 'bstt_k': 'hidden field', 'kddesa': 'hidden field', 'kdprov': 'hidden field', 'khusus': 'hidden field', 'muatan': 'hidden field', 'nmdesa': 'hidden field', 'nmprov': 'hidden field', 'posisi': 'hidden field', 'rw_dki': 'hidden field', 'segmen': 'hidden field', 'sumber': 'hidden field', 'dom_sls': 'hidden field', 'periode': 'hidden field', 'tingkat': 'hidden field', 'idsubsls': 'hidden field', 'kdsubsls': 'hidden field', 'nm_gedung': 'hidden field', 'wil_campur': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'HISTO_0': 'hidden field', 'HISTO_1': 'hidden field', 'HISTO_2': 'hidden field', 'HISTO_3': 'hidden field', 'pct_slum_vs_non': 'hidden field', 'Percentage of Slum (Building Only)': 'inline label - visible with data', });
lyr_Klasifikasi_sls_2.set('fieldLabels', {'kk': 'hidden field', 'gid': 'hidden field', 'ikn': 'hidden field', 'bstt': 'hidden field', 'luas': 'hidden field', 'bsbtt': 'hidden field', 'idsls': 'hidden field', 'kdkab': 'hidden field', 'kdkec': 'hidden field', 'kdsls': 'hidden field', 'nmkab': 'hidden field', 'nmkec': 'hidden field', 'nmsls': 'inline label - visible with data', 'bstt_k': 'hidden field', 'kddesa': 'hidden field', 'kdprov': 'hidden field', 'khusus': 'hidden field', 'muatan': 'hidden field', 'nmdesa': 'hidden field', 'nmprov': 'hidden field', 'posisi': 'hidden field', 'rw_dki': 'hidden field', 'segmen': 'hidden field', 'sumber': 'hidden field', 'dom_sls': 'hidden field', 'periode': 'hidden field', 'tingkat': 'hidden field', 'idsubsls': 'hidden field', 'kdsubsls': 'hidden field', 'nm_gedung': 'hidden field', 'wil_campur': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', '_count': 'hidden field', '_sum': 'hidden field', '_mean': 'hidden field', '_majority': 'hidden field', 'Class Majority': 'inline label - always visible', });
lyr_SLSmerged_3.set('fieldLabels', {'kk': 'no label', 'gid': 'no label', 'ikn': 'no label', 'bstt': 'no label', 'luas': 'no label', 'bsbtt': 'no label', 'idsls': 'no label', 'kdkab': 'no label', 'kdkec': 'no label', 'kdsls': 'no label', 'nmkab': 'no label', 'nmkec': 'no label', 'nmsls': 'no label', 'bstt_k': 'no label', 'kddesa': 'no label', 'kdprov': 'no label', 'khusus': 'no label', 'muatan': 'no label', 'nmdesa': 'no label', 'nmprov': 'no label', 'posisi': 'no label', 'rw_dki': 'no label', 'segmen': 'no label', 'sumber': 'no label', 'dom_sls': 'no label', 'periode': 'no label', 'tingkat': 'no label', 'idsubsls': 'no label', 'kdsubsls': 'no label', 'nm_gedung': 'no label', 'wil_campur': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_BatasKelurahan_4.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID': 'hidden field', 'NAMOBJ': 'hidden field', 'FCODE': 'hidden field', 'REMARK': 'hidden field', 'METADATA': 'hidden field', 'SRS_ID': 'hidden field', 'KDBBPS': 'hidden field', 'KDCBPS': 'hidden field', 'KDCPUM': 'hidden field', 'KDEBPS': 'hidden field', 'KDEPUM': 'hidden field', 'KDPBPS': 'hidden field', 'KDPKAB': 'hidden field', 'KDPPUM': 'hidden field', 'LUASWH': 'hidden field', 'TIPADM': 'hidden field', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMPR': 'hidden field', 'WIADKC': 'hidden field', 'WIADKK': 'hidden field', 'WIADPR': 'hidden field', 'WIADKD': 'hidden field', 'UUPP': 'hidden field', 'LUAS': 'hidden field', });
lyr_BatasKelurahan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});