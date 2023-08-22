import StoreLocations from '../locations';
import { useSelector } from 'react-redux';
import Map, { DirectionMap } from '../Map';
import { Sidebar } from './Sidebar';
import Header from './Header';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import SkeletonLoader from "./skeletons/SkeletonLoader";
const TemplateLayout = () => {
    StoreLocations();
    const LocationsData = useSelector(state => state.StoreLocations);
    var SiteData = useSelector(state => state.SiteData);
    const headerColor = SiteData.header_color ? SiteData.header_color : '#fff';
    const sliderColor = SiteData.sliderColor ? SiteData.sliderColor : '#0000ff';
    const headerTextColor = SiteData.header_text_color ? SiteData.header_text_color : '#000';
    const clusterColor = SiteData.cluster_color ? SiteData.cluster_color : '#fff';
    const clusterTextColor = SiteData.cluster_text_color ? SiteData.cluster_text_color : '#0000ff';
    const directionBtnColor = SiteData.direction_btn_color ? SiteData.direction_btn_color : '#efefef';
    const directionBtnTextColor = SiteData.direction_btn_text_color ? SiteData.direction_btn_text_color : '#000';
    const websiteBtnColor = SiteData.website_btn_color ? SiteData.website_btn_color : '#ccc';
    const websiteBtnTextColor = SiteData.website_btn_text_color ? SiteData.website_btn_text_color : '#000';
    const titleColor = SiteData.sidebar_stores_title_color ? SiteData.sidebar_stores_title_color : '#000';
    var Storeclicked = useSelector(state => state.Storeclicked);
    const sidebarPosition = SiteData.sidebarposition;
    const gridClass = ('bottom-grid' === sidebarPosition) ? 'rslBottomSidebar rslGridStore' : 'rslBottomSidebar';
    const mapXs = ('hide' === sidebarPosition || 'bottom-list' === sidebarPosition || 'bottom-grid' === sidebarPosition) ? 12 : 6;
    const mapMd = ('hide' === sidebarPosition || 'bottom-list' === sidebarPosition || 'bottom-grid' === sidebarPosition) ? 12 : 8;
    const barXs = ('hide' === sidebarPosition || 'bottom-list' === sidebarPosition || 'bottom-grid' === sidebarPosition) ? 12 : 6;
    const barMd = ('hide' === sidebarPosition || 'bottom-list' === sidebarPosition || 'bottom-grid' === sidebarPosition) ? 12 : 4;
    if ( undefined === LocationsData.data ) {
        return(<SkeletonLoader />);
    }
    return (
    <Container maxWidth="xl">
        <style>
            {`
            div#rslStoreLocator .rslStoresHeader{
                background:${headerColor};
            }
            div#rslStoreLocator div.rslRadiusSLider span.MuiSlider-valueLabel{
                background:${headerTextColor};
            }
            div#rslStoreLocator div.rslRadiusSLider span.MuiSlider-valueLabel span{
                color:${headerColor};
            }
            div#rslStoreLocator .rslCountryStateCity input{
                color:${headerTextColor};
                background:none;
                box-shadow:none;
                border:none;
            }
            div#rslStoreLocator .rslCountryStateCity label, div#rslStoreLocator .rslCountryStateCity svg, .rslRadiusSLider p{
                color:${headerTextColor};
            }
            div#rslStoreLocator .rslCountryStateCity fieldset{
                border-color:${headerTextColor};
                background:transparent;
            }
            .div#rslStoreLocator rslRadiusSLider span{
                color:${sliderColor};
            }
            div#rslStoreLocator .categories_dropdown label, .categories_dropdown div, div#rslStoreLocator .categories_dropdown svg{
                color:${headerTextColor};
            }
            div#rslStoreLocator .categories_dropdown fieldset{
                border-color:${headerTextColor};
                background:transparent;
            }
            div#rslStoreLocator input.autocompletefields{
                width:80%;
                color:${headerTextColor};
                border:1px solid ${headerTextColor};
                background:${headerColor};
            }
            div#rslStoreLocator input.autocompletefields::placeholder{
                color:${headerTextColor};
                opacity:1;
            }
            div#rslStoreLocator .cluster-marker{
                color:${clusterTextColor};
                background:${clusterColor};
            }
            button.map_direction_btn{
                background:${directionBtnColor};
                color:${directionBtnTextColor};
                width:100%;
                font-size:12px;
            }
            button.sidebar_direction_button{
                background:${directionBtnColor};
                color:${directionBtnTextColor};
            }
            a.map_website_btn{
                background:${websiteBtnColor};
                color:${websiteBtnTextColor};
                width:100%;
                font-size:12px;
                margin-left:1px;
            }
            .map_store_title{
                color:${titleColor};
                margin:10px 0;
            }
            a.rslStoreWebsiteBtn{
                background:${websiteBtnColor};
                color:${websiteBtnTextColor};
            }
            a.singleStoreWebsiteBtn{
                background:${websiteBtnColor};
                color:${websiteBtnTextColor};
                margin-left:5px;
            }
        `}
        </style>
        <Header />
        <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={2}>
                {('left' === sidebarPosition || !sidebarPosition) ? 
                <Grid item xs={barXs} md={barMd}><div className="storelocations"><Sidebar /></div></Grid> : ''}
                <Grid item xs={mapXs} md={mapMd}>
                    { Storeclicked.clicked ? <DirectionMap /> : <Map /> }
                </Grid>
                {'right' === sidebarPosition ? 
                <Grid item xs={barXs} md={barMd}><div className="storelocations"><Sidebar /></div></Grid> : ''}
            </Grid>
        </Box>
        <Box sx={{ flexGrow: 1 }}>
            {('bottom-list' === sidebarPosition || 'bottom-grid' === sidebarPosition) ? 
            <Grid container spacing={2} className={gridClass}><Sidebar /></Grid> : ''}
        </Box>
    </Container>
    );
}
export default TemplateLayout;