import IMAGE from 'next/image'
import Header from "@/components/Header"
import Navitems from "@/components/Navitems"
import UserDropdown from "@/components/UserDropdown"
import TradingViewWidget from "@/components/TradingViewWidget"
import { MARKET_OVERVIEW_WIDGET_CONFIG } from "@/lib/constants"
import { HEATMAP_WIDGET_CONFIG } from "@/lib/constants"
import { TOP_STORIES_WIDGET_CONFIG } from "@/lib/constants"
import { MARKET_DATA_WIDGET_CONFIG } from "@/lib/constants"

const Home = () => {

  const scriptUrl = 'https://s3.tradingview.com/external-embedding/embed-widget-'
  return (
    <div className="flex min-h-screen home-wrapper">
      <section className="grid w-full gap-8 home-section">
        <div className="md:col-span-1 xl:col-span-1">
          <TradingViewWidget 
            title="Stock Chart by DMP"
            scriptUrl={`${scriptUrl}advanced-chart.js`}
            config={MARKET_OVERVIEW_WIDGET_CONFIG}
            className="custom-chart"
            height={600}
          />
        </div>
        <div className="md:col-span-1 xl:col-span-2">
          <TradingViewWidget 
            title="Stock Heatmap by DMP"
            scriptUrl={`${scriptUrl}stock-heatmap.js`}
            config={HEATMAP_WIDGET_CONFIG}
            height={600}
          />
        </div>
      </section>
      <section className="grid w-full gap-8 home-section">
        <div className="h-full md:col-span-1 xl:col-span-1">
          <TradingViewWidget 
            title="Top Stories by DMP"  
            scriptUrl={`${scriptUrl}timeline.js`}
            config={TOP_STORIES_WIDGET_CONFIG}
            className="custom-chart"
            height={600}
          />
        </div>
        <div className="h-full md:col-span-1 xl:col-span-2">
          <TradingViewWidget 
            title="Market Data by DMP"
            scriptUrl={`${scriptUrl}market-quotes.js`}
            config={MARKET_DATA_WIDGET_CONFIG}
            height={600}
          />
        </div>
      </section>
    </div>
  )
}

export default Home