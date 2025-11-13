ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32651").setExtent([709730.873873, 895720.617748, 728289.261359, 905952.872979]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_ManagementZoneMKRNP_2 = new ol.format.GeoJSON();
var features_ManagementZoneMKRNP_2 = format_ManagementZoneMKRNP_2.readFeatures(json_ManagementZoneMKRNP_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_ManagementZoneMKRNP_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ManagementZoneMKRNP_2.addFeatures(features_ManagementZoneMKRNP_2);
var lyr_ManagementZoneMKRNP_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ManagementZoneMKRNP_2, 
                style: style_ManagementZoneMKRNP_2,
                popuplayertitle: 'Management Zone MKRNP',
                interactive: true,
    title: 'Management Zone MKRNP<br />\
    <img src="styles/legend/ManagementZoneMKRNP_2_0.png" /> Multiple Use Zone<br />\
    <img src="styles/legend/ManagementZoneMKRNP_2_1.png" /> Strict Protection Zone<br />' });
var format_BufferZone_3 = new ol.format.GeoJSON();
var features_BufferZone_3 = format_BufferZone_3.readFeatures(json_BufferZone_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_BufferZone_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BufferZone_3.addFeatures(features_BufferZone_3);
var lyr_BufferZone_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BufferZone_3, 
                style: style_BufferZone_3,
                popuplayertitle: 'Buffer Zone',
                interactive: false,
                title: '<img src="styles/legend/BufferZone_3.png" /> Buffer Zone'
            });
var format_KeyBiodiversityArea_4 = new ol.format.GeoJSON();
var features_KeyBiodiversityArea_4 = format_KeyBiodiversityArea_4.readFeatures(json_KeyBiodiversityArea_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_KeyBiodiversityArea_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KeyBiodiversityArea_4.addFeatures(features_KeyBiodiversityArea_4);
var lyr_KeyBiodiversityArea_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KeyBiodiversityArea_4, 
                style: style_KeyBiodiversityArea_4,
                popuplayertitle: 'Key Biodiversity Area',
                interactive: false,
                title: '<img src="styles/legend/KeyBiodiversityArea_4.png" /> Key Biodiversity Area'
            });
var format_Land_Classification_5 = new ol.format.GeoJSON();
var features_Land_Classification_5 = format_Land_Classification_5.readFeatures(json_Land_Classification_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_Land_Classification_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Land_Classification_5.addFeatures(features_Land_Classification_5);
var lyr_Land_Classification_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Land_Classification_5, 
                style: style_Land_Classification_5,
                popuplayertitle: 'Land_Classification',
                interactive: true,
    title: 'Land_Classification<br />\
    <img src="styles/legend/Land_Classification_5_0.png" /> Alienable/Disposable<br />\
    <img src="styles/legend/Land_Classification_5_1.png" /> Forestlands<br />' });
var format_CADTBoundarydaraghuyan_cadt_boundary_6 = new ol.format.GeoJSON();
var features_CADTBoundarydaraghuyan_cadt_boundary_6 = format_CADTBoundarydaraghuyan_cadt_boundary_6.readFeatures(json_CADTBoundarydaraghuyan_cadt_boundary_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_CADTBoundarydaraghuyan_cadt_boundary_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CADTBoundarydaraghuyan_cadt_boundary_6.addFeatures(features_CADTBoundarydaraghuyan_cadt_boundary_6);
var lyr_CADTBoundarydaraghuyan_cadt_boundary_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CADTBoundarydaraghuyan_cadt_boundary_6, 
                style: style_CADTBoundarydaraghuyan_cadt_boundary_6,
                popuplayertitle: 'CADT Boundary — daraghuyan_cadt_boundary',
                interactive: false,
                title: '<img src="styles/legend/CADTBoundarydaraghuyan_cadt_boundary_6.png" /> CADT Boundary — daraghuyan_cadt_boundary'
            });
var format_Waterwaywaterway_7 = new ol.format.GeoJSON();
var features_Waterwaywaterway_7 = format_Waterwaywaterway_7.readFeatures(json_Waterwaywaterway_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_Waterwaywaterway_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Waterwaywaterway_7.addFeatures(features_Waterwaywaterway_7);
var lyr_Waterwaywaterway_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Waterwaywaterway_7, 
                style: style_Waterwaywaterway_7,
                popuplayertitle: 'Waterway — waterway',
                interactive: false,
                title: '<img src="styles/legend/Waterwaywaterway_7.png" /> Waterway — waterway'
            });
var format_FMRPhase2_8 = new ol.format.GeoJSON();
var features_FMRPhase2_8 = format_FMRPhase2_8.readFeatures(json_FMRPhase2_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_FMRPhase2_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FMRPhase2_8.addFeatures(features_FMRPhase2_8);
var lyr_FMRPhase2_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FMRPhase2_8, 
                style: style_FMRPhase2_8,
                popuplayertitle: 'FMR Phase 2',
                interactive: true,
                title: '<img src="styles/legend/FMRPhase2_8.png" /> FMR Phase 2'
            });
var format_Lines_9 = new ol.format.GeoJSON();
var features_Lines_9 = format_Lines_9.readFeatures(json_Lines_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_Lines_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lines_9.addFeatures(features_Lines_9);
var lyr_Lines_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Lines_9, 
                style: style_Lines_9,
                popuplayertitle: 'Lines',
                interactive: false,
                title: '<img src="styles/legend/Lines_9.png" /> Lines'
            });
var format_PWSPipeline_10 = new ol.format.GeoJSON();
var features_PWSPipeline_10 = format_PWSPipeline_10.readFeatures(json_PWSPipeline_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_PWSPipeline_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PWSPipeline_10.addFeatures(features_PWSPipeline_10);
var lyr_PWSPipeline_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PWSPipeline_10, 
                style: style_PWSPipeline_10,
                popuplayertitle: 'PWS — Pipeline',
                interactive: false,
                title: '<img src="styles/legend/PWSPipeline_10.png" /> PWS — Pipeline'
            });
var format_Placemarks_11 = new ol.format.GeoJSON();
var features_Placemarks_11 = format_Placemarks_11.readFeatures(json_Placemarks_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_Placemarks_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Placemarks_11.addFeatures(features_Placemarks_11);
var lyr_Placemarks_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Placemarks_11, 
                style: style_Placemarks_11,
                popuplayertitle: 'Placemarks',
                interactive: true,
                title: '<img src="styles/legend/Placemarks_11.png" /> Placemarks'
            });
var format_Housing_12 = new ol.format.GeoJSON();
var features_Housing_12 = format_Housing_12.readFeatures(json_Housing_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32651'});
var jsonSource_Housing_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Housing_12.addFeatures(features_Housing_12);
var lyr_Housing_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Housing_12, 
                style: style_Housing_12,
                popuplayertitle: 'Housing',
                interactive: false,
                title: '<img src="styles/legend/Housing_12.png" /> Housing'
            });
var group_PWS = new ol.layer.Group({
                                layers: [lyr_Lines_9,lyr_PWSPipeline_10,lyr_Placemarks_11,lyr_Housing_12,],
                                fold: 'open',
                                title: 'PWS'});
var group_MKRNP = new ol.layer.Group({
                                layers: [lyr_ManagementZoneMKRNP_2,lyr_BufferZone_3,lyr_KeyBiodiversityArea_4,],
                                fold: 'close',
                                title: 'MKRNP'});
var group_Ortho = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Ortho'});

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(false);lyr_ManagementZoneMKRNP_2.setVisible(true);lyr_BufferZone_3.setVisible(true);lyr_KeyBiodiversityArea_4.setVisible(true);lyr_Land_Classification_5.setVisible(false);lyr_CADTBoundarydaraghuyan_cadt_boundary_6.setVisible(true);lyr_Waterwaywaterway_7.setVisible(true);lyr_FMRPhase2_8.setVisible(true);lyr_Lines_9.setVisible(true);lyr_PWSPipeline_10.setVisible(true);lyr_Placemarks_11.setVisible(true);lyr_Housing_12.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleSatelliteHybrid_1,group_MKRNP,lyr_Land_Classification_5,lyr_CADTBoundarydaraghuyan_cadt_boundary_6,lyr_Waterwaywaterway_7,lyr_FMRPhase2_8,group_PWS];
lyr_ManagementZoneMKRNP_2.set('fieldAliases', {'ID': 'ID', 'BlockNumbe': 'BlockNumbe', 'BarangayNa': 'BarangayNa', 'Area': 'Area', 'Name': 'Name', 'Descriptio': 'Descriptio', });
lyr_BufferZone_3.set('fieldAliases', {'ID': 'ID', 'ID2': 'ID2', 'Color': 'Color', 'corners': 'corners', 'length': 'length', 'Parcel': 'Parcel', 'ParcelId': 'ParcelId', 'LotNumber': 'LotNumber', 'BlockNumbe': 'BlockNumbe', 'SurveyPlan': 'SurveyPlan', 'BarangayNa': 'BarangayNa', 'Area': 'Area', 'Claimant': 'Claimant', 'TiePointId': 'TiePointId', 'IsValidate': 'IsValidate', 'Applicatio': 'Applicatio', 'PlaCount': 'PlaCount', 'ApplicantN': 'ApplicantN', 'IsReconstr': 'IsReconstr', 'Verified': 'Verified', 'ParcelSour': 'ParcelSour', 'IsDocument': 'IsDocument', 'CancelFlag': 'CancelFlag', 'LockRecord': 'LockRecord', 'PLAStatus': 'PLAStatus', 'SurveyType': 'SurveyType', 'ApproveDat': 'ApproveDat', 'CaseNumber': 'CaseNumber', 'IsGovernme': 'IsGovernme', 'MUNICIPALI': 'MUNICIPALI', 'PROVINCE': 'PROVINCE', });
lyr_KeyBiodiversityArea_4.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'kba_name': 'kba_name', 'kba_type': 'kba_type', 'municipali': 'municipali', 'province': 'province', 'hectares': 'hectares', 'biogeozone': 'biogeozone', 'region': 'region', });
lyr_Land_Classification_5.set('fieldAliases', {'LandClassi': 'LandClassi', 'LC_Zone': 'LC_Zone', 'Protected': 'Protected', });
lyr_CADTBoundarydaraghuyan_cadt_boundary_6.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'cadtnum': 'cadtnum', 'ad_name': 'ad_name', 'prov': 'prov', 'mun': 'mun', 'brgy': 'brgy', 'tribe': 'tribe', 'status': 'status', 'CADT': 'CADT', 'layer': 'layer', 'path': 'path', 'AREA': 'AREA', 'PERIMETER': 'PERIMETER', 'HECTARES': 'HECTARES', });
lyr_Waterwaywaterway_7.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'waterway': 'waterway', 'intermittent': 'intermittent', 'tunnel': 'tunnel', 'layer': 'layer', 'name': 'name', });
lyr_FMRPhase2_8.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'length': 'length', });
lyr_Lines_9.set('fieldAliases', {'fid': 'fid', 'FID_': 'FID_', 'Entity': 'Entity', 'Layer': 'Layer', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', });
lyr_PWSPipeline_10.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'length': 'length', });
lyr_Placemarks_11.set('fieldAliases', {'fid': 'fid', 'name': 'name', });
lyr_Housing_12.set('fieldAliases', {'fid': 'fid', });
lyr_ManagementZoneMKRNP_2.set('fieldImages', {'ID': '', 'BlockNumbe': '', 'BarangayNa': '', 'Area': '', 'Name': '', 'Descriptio': '', });
lyr_BufferZone_3.set('fieldImages', {'ID': '', 'ID2': '', 'Color': '', 'corners': '', 'length': '', 'Parcel': '', 'ParcelId': '', 'LotNumber': '', 'BlockNumbe': '', 'SurveyPlan': '', 'BarangayNa': '', 'Area': '', 'Claimant': '', 'TiePointId': '', 'IsValidate': '', 'Applicatio': '', 'PlaCount': '', 'ApplicantN': '', 'IsReconstr': '', 'Verified': '', 'ParcelSour': '', 'IsDocument': '', 'CancelFlag': '', 'LockRecord': '', 'PLAStatus': '', 'SurveyType': '', 'ApproveDat': '', 'CaseNumber': '', 'IsGovernme': '', 'MUNICIPALI': '', 'PROVINCE': '', });
lyr_KeyBiodiversityArea_4.set('fieldImages', {'fid': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'kba_name': '', 'kba_type': '', 'municipali': '', 'province': '', 'hectares': '', 'biogeozone': '', 'region': '', });
lyr_Land_Classification_5.set('fieldImages', {'LandClassi': '', 'LC_Zone': '', 'Protected': '', });
lyr_CADTBoundarydaraghuyan_cadt_boundary_6.set('fieldImages', {'fid': '', 'ID': '', 'cadtnum': '', 'ad_name': '', 'prov': '', 'mun': '', 'brgy': '', 'tribe': '', 'status': '', 'CADT': '', 'layer': '', 'path': '', 'AREA': '', 'PERIMETER': '', 'HECTARES': '', });
lyr_Waterwaywaterway_7.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'waterway': '', 'intermittent': '', 'tunnel': '', 'layer': '', 'name': '', });
lyr_FMRPhase2_8.set('fieldImages', {'fid': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'length': '', });
lyr_Lines_9.set('fieldImages', {'fid': '', 'FID_': '', 'Entity': '', 'Layer': '', 'Color': '', 'Linetype': '', 'Elevation': '', 'LineWt': '', 'RefName': '', });
lyr_PWSPipeline_10.set('fieldImages', {'fid': '', 'name': '', 'length': '', });
lyr_Placemarks_11.set('fieldImages', {'fid': '', 'name': '', });
lyr_Housing_12.set('fieldImages', {'fid': '', });
lyr_ManagementZoneMKRNP_2.set('fieldLabels', {'ID': 'hidden field', 'BlockNumbe': 'hidden field', 'BarangayNa': 'hidden field', 'Area': 'hidden field', 'Name': 'no label', 'Descriptio': 'hidden field', });
lyr_BufferZone_3.set('fieldLabels', {'ID': 'no label', 'ID2': 'no label', 'Color': 'no label', 'corners': 'no label', 'length': 'no label', 'Parcel': 'no label', 'ParcelId': 'no label', 'LotNumber': 'no label', 'BlockNumbe': 'no label', 'SurveyPlan': 'no label', 'BarangayNa': 'no label', 'Area': 'no label', 'Claimant': 'no label', 'TiePointId': 'no label', 'IsValidate': 'no label', 'Applicatio': 'no label', 'PlaCount': 'no label', 'ApplicantN': 'no label', 'IsReconstr': 'no label', 'Verified': 'no label', 'ParcelSour': 'no label', 'IsDocument': 'no label', 'CancelFlag': 'no label', 'LockRecord': 'no label', 'PLAStatus': 'no label', 'SurveyType': 'no label', 'ApproveDat': 'no label', 'CaseNumber': 'no label', 'IsGovernme': 'no label', 'MUNICIPALI': 'no label', 'PROVINCE': 'no label', });
lyr_KeyBiodiversityArea_4.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'kba_name': 'no label', 'kba_type': 'no label', 'municipali': 'no label', 'province': 'no label', 'hectares': 'no label', 'biogeozone': 'no label', 'region': 'no label', });
lyr_Land_Classification_5.set('fieldLabels', {'LandClassi': 'no label', 'LC_Zone': 'hidden field', 'Protected': 'hidden field', });
lyr_CADTBoundarydaraghuyan_cadt_boundary_6.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'cadtnum': 'no label', 'ad_name': 'no label', 'prov': 'no label', 'mun': 'no label', 'brgy': 'no label', 'tribe': 'no label', 'status': 'no label', 'CADT': 'no label', 'layer': 'no label', 'path': 'no label', 'AREA': 'no label', 'PERIMETER': 'no label', 'HECTARES': 'no label', });
lyr_Waterwaywaterway_7.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'waterway': 'no label', 'intermittent': 'no label', 'tunnel': 'no label', 'layer': 'no label', 'name': 'no label', });
lyr_FMRPhase2_8.set('fieldLabels', {'fid': 'hidden field', 'Name': 'hidden field', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'length': 'no label', });
lyr_Lines_9.set('fieldLabels', {'fid': 'no label', 'FID_': 'no label', 'Entity': 'no label', 'Layer': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', });
lyr_PWSPipeline_10.set('fieldLabels', {'fid': 'no label', 'name': 'no label', 'length': 'no label', });
lyr_Placemarks_11.set('fieldLabels', {'fid': 'hidden field', 'name': 'no label', });
lyr_Housing_12.set('fieldLabels', {'fid': 'no label', });
lyr_Housing_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});