export const profile = {
  name: "Adham Reda",
  fullName: "Adham Reda Ghazi Shaaban",
  title: "Data Analyst",
  location: "El Mansoura, Dakahlia, Egypt",
  email: "adhashmax@gmail.com",
  linkedin: "https://linkedin.com/in/adham-reda77",
  github: "https://github.com/AdhamrEDA11",
  whatsapp: "https://wa.me/201027653324",
  formspreeFormId: "xbgjooaa",
  resumeUrl: "/Adham_Reda_CV.pdf",
  cvUrl: "/Adham_Reda_CV.pdf"
};

export type Insight = { label: string; value: string };

export type CaseStudySection = {
  heading: string;
  body: string[];
};

export type Project = {
  slug: string;
  type: string;
  title: string;
  objective: string;
  description: string;
  cardSummary?: { title: string; description: string; datasetScale: string };
  tools: string[];
  datasetScale: string;
  keyResultLabel: string;
  keyResultValue: string;
  image: string;
  githubUrl?: string;
  gallery?: { src: string; caption: string }[];
  galleryAspect?: string;
  cardImages?: string[];
  insights: Insight[];
  workflow: { group: string; items: string[] }[];
  caseStudy: CaseStudySection[];
  recommendations: string[];
};

export const projects: Project[] = [
  {
    slug: "uk-rail-intelligence-analytics",
    cardSummary: {
      title: "UK Rail Intelligence",
      description: "Weather was the leading cause of disruption across 4,172 delayed or cancelled journeys. A daily pipeline feeds the Power BI report on revenue, delays and May ticket forecasts. Station coordinates and daily weather come from the Open-Meteo APIs; the places near each station were collected by a Selenium scraper over Google Maps listings.",
      datasetScale: "31,653 journeys · 31 stations"
    },
    githubUrl: "https://github.com/AdhamrEDA11/uk-rail-intelligence-analytics",
    type: "SQL Server · Python · Power BI · DAX · GitHub Actions",
    title: "Rail Intelligence — UK ticket journeys, modelled and forecast",
    objective:
      "Turn four months of UK ticket sales into one model that answers where the network earns, where it loses time, and what May 2024 will sell.",
    description:
      "31,653 ticket journeys cleaned in SQL Server and modelled into a five-table star schema, forecast for May 2024, and reported in an eight-page Power BI report. Everything behind the report runs by itself in GitHub Actions: seven numbered notebooks pull the pinned inputs, clean, model, forecast, publish and verify every day at 01:00 UTC, and the report reads the published tables over HTTPS, so its only manual step is a refresh.",
    tools: ["SQL Server", "Python", "Power BI", "DAX", "GitHub Actions", "pandas"],
    datasetScale:
      "31,653 ticket journeys over 121 days · 31 stations · 3,751 station-day weather rows · 703 nearby places · 5 model tables plus the 5 ML tables the forecast page reads",
    keyResultLabel: "Revenue Modelled",
    keyResultValue: "£741,921",
    image: "/images/rail-gallery/executive-overview.png",
    galleryAspect: "2/1",
    cardImages: [
      "/images/rail-gallery/card-executive-overview.png",
      "/images/rail-gallery/card-revenue-and-tickets.png",
      "/images/rail-gallery/card-time-and-delays.png",
      "/images/rail-gallery/card-network-map.png",
      "/images/rail-gallery/card-weather-impact.png",
      "/images/rail-gallery/card-station-explorer.png",
      "/images/rail-gallery/card-machine-learning.png",
      "/images/rail-gallery/card-home.png"
    ],
    gallery: [
      { src: "/images/rail-gallery/home.png", caption: "Home — the landing page and the navigation across the eight pages" },
      { src: "/images/rail-gallery/executive-overview.png", caption: "Executive Overview — the five headline cards, daily rides, top routes and class share" },
      { src: "/images/rail-gallery/revenue-and-tickets.png", caption: "Revenue & Tickets — revenue by month, route, class, ticket type and channel" },
      { src: "/images/rail-gallery/network-map.png", caption: "Network Map — departures by station on a map, with each station's share" },
      { src: "/images/rail-gallery/time-and-delays.png", caption: "Time & Delays — delay rate, average delay, reasons, by hour and by day of week" },
      { src: "/images/rail-gallery/weather-impact.png", caption: "Weather Impact — temperature, rain and wind against the journeys affected" },
      { src: "/images/rail-gallery/station-explorer.png", caption: "Station Explorer — places near each station, with category, rating and opening hours" },
      { src: "/images/rail-gallery/machine-learning.png", caption: "Machine Learning — the May forecast, its 90% range, and the five models compared" }
    ],
    insights: [
      { label: "Journeys", value: "31,653" },
      { label: "Revenue", value: "£741,921" },
      { label: "Average Fare", value: "£23.44" },
      { label: "Delayed or Cancelled", value: "13.18%" },
      { label: "Average Delay", value: "42.2 min" },
      { label: "May 2024 Forecast", value: "8,094 tickets" }
    ],
    workflow: [
      { group: "SQL Server", items: ["Raw landing table", "Six cleaning rules", "Five-table star schema", "Nine assertions"] },
      { group: "Python", items: ["Seven pipeline notebooks", "Forecast and recommender", "Publish and verify"] },
      { group: "Power BI", items: ["44 DAX measures", "Eight-page report", "Six relationships"] },
      { group: "GitHub Actions", items: ["Daily 01:00 UTC run", "Ten tables published", "Hashes verified over HTTPS"] }
    ],
    caseStudy: [
      {
        heading: "Team",
        body: [
          "The analysis began as a team project on the DEPI (Digital Egypt Pioneers Initiative) data analyst program, six people over four months of ticket sales. This repository is that analysis rebuilt so it runs on its own: the same cleaning rules, the same model and the same numbers, moved into seven notebooks and a daily pipeline with no manual step behind the report."
        ]
      },
      {
        heading: "Business Problem",
        body: [
          "A ticket export holds the money and the time at once: what was sold, on which route, in which class, through which channel, and what happened on the day. Read one row at a time it answers nothing. The questions a network operator asks are the same three every month: which routes carry the revenue, where the delay actually comes from, and what next month will sell.",
          "The original project answered them once, by hand, in a folder on one laptop. The export was imported through a wizard, the cleaning was a script that assumed tables it never created, and the report read five CSVs from a Downloads folder that no code produced. A refresh could not be repeated. Rebuilding it meant making every one of those steps reproducible and keeping the numbers identical."
        ]
      },
      {
        heading: "Data",
        body: [
          "One CSV, 31,653 rows and 18 columns, covering 1 January to 30 April 2024 across 121 journey days: purchase date and time, journey date and time, route, ticket class and type, purchase channel, railcard, price, journey status, delay minutes and delay reason. Alongside it, three enrichment files: 31 stations with coordinates, daily weather for those stations, and 703 places within walking distance of them.",
          "Every input is pinned by commit and sha256 in config/sources.toml, and notebook 01 refuses to run if a file does not match. A run today and a run in six months therefore build the same numbers, and a file that changes upstream stops the job instead of moving a figure quietly."
        ]
      },
      {
        heading: "Cleaning",
        body: [
          "The raw file lands in a landing table untouched, and the working copy is built from it, so the raw table is never edited. Six normalisation rules from the project's own cleaning script then run unchanged: station names unified (Edinburgh Waverley had arrived under two spellings), delay reasons reduced to a fixed set, 'No Delay' filled for the 27,481 on-time journeys, price bounds checked against the real range of £1 to £267, and the two derived date columns kept equal to the dates they copy.",
          "The audit that follows is not a printout: 13 checks, each able to fail the run, including no duplicate transaction, the missing arrival times belonging exactly to the 1,880 cancelled journeys, and the exported CSV hashing to the pinned snapshot value (6,672,521 bytes)."
        ]
      },
      {
        heading: "Modelling",
        body: [
          "The model is a star schema in SQL Server: fact_journey at one row per ticket journey (31,653), fact_weather_daily at one row per station per day (3,751), dim_station (31), dim_date (145 days, 8 December 2023 to 30 April 2024) and station_nearby_places (703). Six relationships join them on real keys, and nine assertions run after the build: row counts, the 145-day calendar, revenue of £741,921.00, 4,172 delayed or cancelled journeys, 1,118 refund requests, and no journey without a station.",
          "The three enrichment files arrived in the original project through an import wizard that renamed their columns and recorded nothing, which is why the model script in the repository reads columns the CSV does not have. The rebuild writes that mapping down and asserts the upstream headers, so a change upstream stops the run instead of producing a silently empty column."
        ]
      },
      {
        heading: "Forecasting",
        body: [
          "The forecast is the team's own notebook, kept as written: it trains on January to March, tests on April and forecasts May 2024 with a 90% range, across seven targets (rides, tickets and revenue, each split into standard and first class). Five models are compared, and Gradient Boosting is the most accurate at 11.0% mean error, against 14.56% for linear regression, 19.51% for random forest and 22.23% and 28.95% for the two baselines.",
          "May 2024 comes out at 8,094 tickets and £189,957 of revenue, with a 90% range of £183,554 to £196,359. The notebook writes five outputs with one set of column names and the report reads five tables with another; that gap was closed by hand once, in a Downloads folder, and is now a module with the mapping written down."
        ]
      },
      {
        heading: "Power BI Report",
        body: [
          "Eight pages, each built around one question: Home, Executive Overview, Revenue & Tickets, Network Map, Time & Delays, Weather Impact, Station Explorer and Machine Learning. The model carries 44 DAX measures and six relationships, and every page shares the same navigation, KPI-card layout and visual template.",
          "The report reads the published tables over HTTPS rather than a local path, so opening it anywhere reads whatever the last run published. The repository carries the report as a PDF, the semantic model beside it as a .bim, and the Power BI Project folder, but never the .pbix itself."
        ]
      },
      {
        heading: "Automation",
        body: [
          "Seven notebooks are the seven steps, and the shared code sits in modules underneath them rather than pasted into cells: pull, clean and load, model, forecast, recommender, publish, verify. A GitHub Actions workflow runs them in order every day at 01:00 UTC, or on demand. It holds one secret, a deploy key for the data repository, and no credentials in the code.",
          "Notebook 06 exports the ten tables the report reads, writes a manifest naming the run that produced them, and pushes both to a separate public repository: https://github.com/AdhamrEDA11/rail-intelligence-data. Notebook 07 then fetches every published file back over HTTPS and hashes it against what the run recorded, applies the report's ten queries to the published files, resolves every DAX reference and visual binding, and lints the Power Query. A broken publish cannot pass as a good one."
        ]
      },
      {
        heading: "Key Insights",
        body: [
          "£741,921 of revenue on 31,653 journeys, an average of £23.44. January is the strongest month at £199,618 and February the weakest at £159,374, and the four months hold between 7,644 and 8,117 tickets each, so demand is flat rather than seasonal.",
          "4,172 journeys (13.18%) were delayed or cancelled, and a late journey runs 42.2 minutes late on average. Weather is the single largest reason with 1,372 journeys, ahead of signal failure (970), staffing (809), technical issues (707) and traffic (314). Standard class carries 90.3% of journeys and First Class 9.7%; Advance tickets are the largest type at 17,561, ahead of Off-Peak (8,752) and Anytime (5,340).",
          "Manchester Piccadilly to Liverpool Lime Street is the busiest route at 4,628 journeys, ahead of London Euston to Birmingham New Street (4,209) and London Kings Cross to York (3,922)."
        ]
      },
      {
        heading: "Business Recommendations",
        body: [
          "Treat weather as an operational input, not a background note: it is the largest single delay reason and the report already carries daily weather per station, so the same data that explains the delay can be used to plan around it.",
          "Protect the four routes that carry the most journeys and the most revenue, since they set both the volume and the delay picture, and hold the forecast to a monthly review: the May figure is a 90% range of £183,554 to £196,359, which is the band the plan should be read against."
        ]
      },
      {
        heading: "Conclusion",
        body: [
          "The result is one pipeline from a pinned raw file to a published, verified set of tables, with the model, the forecast and the report rebuilt on top of it and every figure asserted on the way through. The analysis is the team's; what changed is that it now runs by itself, every day, and says so when it fails."
        ]
      }
    ],
    recommendations: [
      "Use the station-level weather already in the model as an operational input, since weather is the largest single delay reason at 1,372 journeys",
      "Protect the four busiest routes, which set both the volume and the delay picture, and read the May plan against its 90% range of £183,554 to £196,359"
    ]
  },
  {
    slug: "agritech-egypt-agriculture-2000-2024",
    cardSummary: {
      title: "AgriTech — Egypt, 2000–2024",
      description: "Egypt’s crop output rose 51.8% over 25 years. The Power BI report compares growth in harvested area with yield gains using data from FAOSTAT, the World Bank and NASA.",
      datasetScale: "78 crops · 25 years"
    },
    githubUrl: "https://github.com/AdhamrEDA11/agritech-egypt-agriculture",
    type: "SQL Server · T-SQL · Power BI · DAX",
    title: "AgriTech — Egypt's Agriculture, 2000–2024",
    objective:
      "Bring 25 years of public data on crops, irrigation, climate, land and population into one view of Egyptian agriculture.",
    description:
      "Built as a team project on the DEPI program: 13 source files, 8 provider data files plus 5 soil summaries, from FAOSTAT, the World Bank and NASA's MERRA-2, taken through profiling, cleaning and a nine-table star schema in SQL Server, then a 7-page interactive Power BI report with custom DAX whose model adds a tenth table, soil properties, built inside Power BI from the five soil CSVs.",
    tools: ["SQL Server", "T-SQL", "Power BI", "DAX", "Data Modeling"],
    datasetScale: "10 tables in the report model (9 built in SQL Server + soil properties in Power Query) · 83,235 fact rows · 235,532 landing rows as delivered",
    keyResultLabel: "Production Growth",
    keyResultValue: "+51.8%",
    image: "/images/agritech-gallery/overview.png",
    gallery: [
      { src: "/images/agritech-gallery/main-landing.png", caption: "Report landing page — the 6 analysis pages and headline KPIs" },
      { src: "/images/agritech-gallery/overview.png", caption: "Overview — production, harvested area, yield, irrigation and population" },
      { src: "/images/agritech-gallery/production-crops.png", caption: "Production & Crops — yields, top crops and year-over-year change" },
      { src: "/images/agritech-gallery/irrigation-water.png", caption: "Irrigation & Water — equipped vs. actually irrigated land and utilization" },
      { src: "/images/agritech-gallery/climate-agriculture.png", caption: "Climate & Agriculture — rainfall, temperature and seasonality" },
      { src: "/images/agritech-gallery/sustainability-food-security.png", caption: "Sustainability & Food Security — CO2, fertilizer, population and output per capita" },
      { src: "/images/agritech-gallery/soil-natural-resources.png", caption: "Soil & Natural Resources — organic carbon, pH and arable land" },
      { src: "/images/agritech-gallery/powerbi-data-model.png", caption: "Power BI data model — 4 fact tables around 5 dimensions" },
      { src: "/images/agritech-gallery/sql-server-diagram.png", caption: "SQL Server database diagram — the star schema with primary and foreign keys" }
    ],
    insights: [
      { label: "Production", value: "64.57M → 98.02M t" },
      { label: "Harvested Area", value: "+28.7%" },
      { label: "Avg Yield", value: "+18.0%" },
      { label: "Crops Tracked", value: "78" },
      { label: "Dashboard Pages", value: "7" },
      { label: "Model Tables", value: "10" }
    ],
    workflow: [
      { group: "SQL Server", items: ["Data Profiling", "Cleaning & Deduplication", "Fact & Dimension Tables", "Calendar Table"] },
      { group: "Power BI", items: ["Star-Schema Modeling", "Custom DAX Measures", "7-Page Interactive Report"] }
    ],
    caseStudy: [
      { heading: "Team", body: ["Built as a team project on the DEPI (Digital Egypt Pioneers Initiative) data analyst program."] },
      { heading: "Business Problem", body: ["Public data on Egypt's crops, irrigation, climate, land and population sat in separate raw files from three different providers, with no shared structure for tracking 25 years of agricultural change in one place."] },
      { heading: "Data", body: ["8 raw tables from FAOSTAT (crops and livestock, irrigated land), the World Bank (arable land, CO2, fertilizer, population) and NASA's MERRA-2 climate grids (rainfall, temperature), loaded as 235,532 landing rows exactly as delivered, arriving in three different shapes: long FAOSTAT rows, wide World Bank year-columns, and wide MERRA-2 month-columns. Those landing rows include the World Bank files for every country in the download, not just Egypt; filtering to Egypt leaves 7,185 cleaned FAOSTAT rows. The SQL script builds nine tables, four dimensions, a calendar and four facts, 83,235 fact rows in all, and the report's model carries a tenth, a soil-properties table built inside Power BI from the five soil CSVs, which no script in the repository loads."] },
      { heading: "Profiling (SQL Server)", body: ["Profiled every raw table before touching it — row counts, distinct values, NULL rates and data-quality flags. The FAOSTAT profiling step caught a real error in the project brief: codes 5111/5114 were assumed to be irrigated/rainfed area, but the data showed they were livestock and bee stock counts, not land at all. Irrigation was pulled from the correct source file instead."] },
      { heading: "Cleaning", body: ["Standardized each source to Egypt, 2000–2024, with typed numeric columns and dropped notes/duplicate columns. The FAOSTAT table was filtered down to just the three real crop metrics (area harvested, yield, production): 22,568 raw rows become 7,185 clean rows across the 140 items in the FAOSTAT source. Those 140 items are typed in the model's item dimension, and the report's crop measures cover the 78 of them typed as crops; the rest are livestock and processed products."] },
      { heading: "Star-Schema Modeling", body: ["Built 5 dimension tables (Dim_Year, Dim_Item, Dim_Location, Dim_Country, Calendar) and 4 fact tables (Fact_Crops, Fact_Irrigated, Fact_Country_Year, Fact_Climate) with surrogate keys and a defined grain for each — for example Fact_Crops uses MAX(CASE WHEN...) to pivot three FAOSTAT element rows into three measure columns per item-year, and Fact_Climate resolves a 3-letter month code to a YearMonthKey with CHARINDEX to join rainfall and temperature on one integer."] },
      { heading: "Validation", body: ["Ran a single UNION ALL query across all 16 raw, clean and model tables to confirm row counts and year ranges matched expectations before building the report — the whole script is re-runnable, dropping and rebuilding every object from the top."] },
      { heading: "Power BI Report", body: ["Modeled the star schema in Power BI and built a 7-page report (Main, Overview, Production & Crops, Irrigation & Water, Climate & Agriculture, Sustainability & Food Security, Soil & Natural Resources) sharing one navigation bar, KPI-card layout and visual template across every page."] },
      { heading: "Key Insights", body: ["From 2000 to 2024, production rose 51.8% (64.57M to 98.02M t) on 28.7% more harvested area and an 18.0% better average yield, so the extra land carried more of the gain than yield did. Crop output per person fell from 884 kg to 841 kg even as production grew, because population grew faster (+59.5%). Irrigation utilization sits at 85.38% of equipped land, with a gap of 586.71K ha unused."] },
      { heading: "Business Recommendations", body: ["Prioritize yield-boosting measures over further area expansion: harvested area already grew 28.7% against an 18.0% yield gain, so the next increment of production has to come from yield. Target the 586.71K ha irrigation gap to close the difference between equipped and actually irrigated land."] },
      { heading: "Conclusion", body: ["The result is a full pipeline from three raw public data sources to a governed star schema in SQL Server and a 7-page Power BI report, giving a single, validated view of Egyptian agriculture across production, irrigation, climate, sustainability and soil."] }
    ],
    recommendations: [
      "Prioritize yield-boosting measures over further area expansion — harvested area already grew 28.7% against an 18.0% yield gain, so the next gain has to come from yield",
      "Target the 586.71K ha irrigation gap to lift utilization above its current 85.38%"
    ]
  },
  {
    slug: "blinkit-business-analytics-dashboard",
    githubUrl: "https://github.com/AdhamrEDA11/blinkit-quick-commerce-analytics",
    type: "SQL Server · Power BI · DAX",
    title: "Blinkit Business Analytics Dashboard",
    objective:
      "Turn a large quick-commerce dataset into a single, decision-ready view of orders, customers, products, delivery, inventory, and marketing performance.",
    description:
      "Built the full pipeline in SQL Server: cleaned and standardized the raw data, modeled fact and dimension tables with a calendar table, then delivered an 8-page interactive Power BI report, seven content pages plus a landing page, with custom DAX measures.",
    tools: ["SQL Server", "T-SQL", "Power BI", "DAX", "Data Modeling"],
    datasetScale: "12 SQL Server tables · 50K orders",
    keyResultLabel: "Total Revenue",
    keyResultValue: "$232M",
    image: "/images/blinkit-gallery/overview.png",
    gallery: [
      { src: "/images/blinkit-gallery/overview.png", caption: "Overview — revenue, orders, customers and delivery status at a glance" },
      { src: "/images/blinkit-gallery/orders.png", caption: "Orders Analytics — payment mix, order value bands and hourly demand" },
      { src: "/images/blinkit-gallery/customers.png", caption: "Customer Analytics — retention, segments, feedback and sentiment" },
      { src: "/images/blinkit-gallery/products.png", caption: "Product Analytics — category mix, top products and margin" },
      { src: "/images/blinkit-gallery/delivery.png", caption: "Delivery Analytics — on-time rate, delays and delivery operations detail" },
      { src: "/images/blinkit-gallery/inventory.png", caption: "Inventory Analytics — stock received, damaged stock and category breakdown" },
      { src: "/images/blinkit-gallery/marketing.png", caption: "Marketing Performance — spend, conversions, channel ROI and campaigns" },
      { src: "/images/blinkit-gallery/data-model.png", caption: "Power BI data model — relationships across fact, dimension and calendar tables" },
      { src: "/images/blinkit-gallery/sql-server-diagram.png", caption: "SQL Server database diagram of the blinkit_depi database" },
      { src: "/images/blinkit-gallery/tsql-script.png", caption: "T-SQL working script — joins, aggregations and a lookup table build" },
      { src: "/images/blinkit-gallery/landing-page.png", caption: "Report landing page with navigation across all 8 pages" }
    ],
    insights: [
      { label: "Total Revenue", value: "$232M" },
      { label: "Total Orders", value: "50K" },
      { label: "Customers", value: "21.67K" },
      { label: "On-Time Delivery", value: "70.23%" },
      { label: "Customer Retention", value: "68.38%" },
      { label: "Avg Customer Rating", value: "4.05" }
    ],
    workflow: [
      { group: "SQL Server", items: ["Data Cleaning", "Format Standardization", "Fact & Dimension Tables", "Calendar Table"] },
      { group: "Power BI", items: ["Data Modeling", "Custom DAX Measures", "7-Page Interactive Report", "Custom Theme & Navigation"] }
    ],
    caseStudy: [
      { heading: "Business Problem", body: ["Order, customer, product, delivery, inventory, and marketing data lived in separate raw tables, with no single view for tracking how the business was performing from 2023 to 2025."] },
      { heading: "Data", body: ["A 12-table SQL Server database (blinkit_depi) covering 50K orders, 21.67K customers, 237 products in 11 categories, delivery performance, daily inventory, customer feedback, and marketing campaigns."] },
      { heading: "Data Cleaning & Standardization (SQL Server)", body: ["Cleaned the raw data and standardized formats directly in SQL Server before it reached the reporting layer, so every table joined consistently."] },
      { heading: "Data Modeling", body: ["Built fact and dimension tables, a calendar table for time intelligence, and lookup tables such as payment method, then connected them into a relational model in Power BI that drives every page of the report."] },
      { heading: "Orders & Revenue", body: ["Tracked $232M in revenue across 50K orders with a $4.65K average order value, split almost evenly across four payment methods: Wallet (25.35%), UPI (25.05%), Card (24.83%), and Cash (24.77%)."] },
      { heading: "Customers", body: ["Analyzed 21.67K customers with a 68.38% retention rate and a 4.05 average rating: 59.63% of feedback is positive and 14.4% negative, with customer segments (Premium, New, Regular, Inactive) each holding roughly a quarter of the base."] },
      { heading: "Delivery Performance", body: ["70.23% of deliveries arrive on time, 19.79% are slightly delayed, and 9.98% are significantly delayed, at an average delay of 4.37 minutes over an average distance of 2.75 km."] },
      { heading: "Products, Inventory & Marketing", body: ["Broke down revenue and margin (29.62% average) across 237 products, monitored stock received and damaged stock by category and quarter, and evaluated $741.1K in marketing spend: 7M impressions, 2M clicks, and 544K conversions (31.51% conversion rate), with channel ROI holding near 300% across SMS, Social Media, App, and Email."] },
      { heading: "Key Insights", body: ["Nearly 30% of deliveries (14.88K) arrive late, revenue is spread evenly across payment methods and marketing channels, and about a quarter of the customer base (5,478) is inactive."] },
      { heading: "Business Recommendations", body: ["Focus operational effort on the roughly 30% of delayed deliveries, and target the inactive customer segment with reactivation campaigns."] },
      { heading: "Conclusion", body: ["The result is an end-to-end solution, from raw data in SQL Server to an 8-page Power BI report, seven content pages plus a landing page, that lets the business monitor sales, customers, delivery, inventory, and marketing in one place."] }
    ],
    recommendations: [
      "Focus operations on the ~30% of deliveries that arrive late (14.88K orders)",
      "Run reactivation campaigns for the inactive segment (5,478 customers, about 25% of the base)"
    ]
  },
  {
    slug: "sales-analytics-dashboard-end-to-end",
    githubUrl: "https://github.com/AdhamrEDA11/sales-analytics-powerbi-dashboard",
    type: "Power BI · DAX · End-to-End Analytics",
    title: "Sales Analytics Dashboard – End to End",
    objective:
      "Build a full, multi-page Power BI reporting suite covering sales, product, territory, and order-fulfillment performance from a single data model.",
    description:
      "Designed an end-to-end Power BI solution — star-schema data model, 19 DAX measures driving the pages out of a 28-measure table, a custom dark theme, and a 5-page interactive report — to track $30.09M in sales across products, territories, and order operations.",
    tools: ["Power BI", "DAX", "Data Modeling", "Report Design"],
    datasetScale: "1,465 orders · 85,866 units · 250 products",
    keyResultLabel: "Total Sales",
    keyResultValue: "$30.09M",
    image: "/images/salesdepi/overview.png",
    gallery: [
      { src: "/images/salesdepi/overview.png", caption: "Overview — company-wide KPIs at a glance" },
      { src: "/images/salesdepi/sales-analysis.png", caption: "Sales Analysis — trend, YTD/QTD and growth vs. last year" },
      { src: "/images/salesdepi/product-performance.png", caption: "Product Performance — category, sub-category and top-10 products" },
      { src: "/images/salesdepi/territory-performance.png", caption: "Territory Performance — regional map and top territories" },
      { src: "/images/salesdepi/orders-operations.png", caption: "Orders & Operations — fulfillment status and delivery performance" },
      { src: "/images/salesdepi/data-model.png", caption: "Star-schema data model with a dedicated DAX measures table" }
    ],
    insights: [
      { label: "Total Sales", value: "$30.09M" },
      { label: "Total Orders", value: "1,465" },
      { label: "Sales Growth", value: "146.56%" },
      { label: "Total Quantity", value: "85,866" },
      { label: "Avg Order Value", value: "$20.54K" }
    ],
    workflow: [
      { group: "Data Modeling", items: ["Star Schema", "Fact/Dimension Tables", "Date Table"] },
      { group: "DAX", items: ["19 Measures on the Pages", "YoY & YTD/QTD Comparisons", "Ranking & Status Logic"] },
      { group: "Report Design", items: ["5-Page Navigation", "Custom Dark Theme", "Cross-Filtering"] }
    ],
    caseStudy: [
      { heading: "Business Problem", body: ["Sales, product, territory, and fulfillment performance were scattered across raw order data with no single, decision-ready view for stakeholders."] },
      { heading: "Data Modeling", body: ["Built a star-schema model in Power BI: a central factSales table (order, product, customer, ship method, status, and territory keys, plus sales, quantity, freight, and tax) connected to DimProduct, DimTerritory, DimShipmethod, DimStatus, and a dedicated calendar table."] },
      { heading: "DAX Measures", body: ["Created a dedicated measures table of 28 DAX measures, 19 of which the pages use, including Average Order Value, Average Monthly Sales, Sales Growth %, Sales LY/PY, QTD Sales, On-Time Delivery %, Late Orders %, and Top Product."] },
      { heading: "Sales Analysis", body: ["Tracked total, YTD ($5.93M), and QTD ($1.76M) sales alongside a monthly sales trend and year-over-year growth reaching 146.56%."] },
      { heading: "Product Performance", body: ["Broke down sales across 250 products by category and sub-category, surfacing the top 10 sub-categories by sales and revealing Bikes as the dominant category at 80.54% of total sales."] },
      { heading: "Territory Performance", body: ["Mapped sales by territory and territory group, ranking the four largest territories: Canada (35.20%), Northwest (20.45%), France (15.31%) and the United Kingdom (14.22%), 85.18% of sales between them."] },
      { heading: "Orders & Operations", body: ["Monitored 1,465 orders and 85,866 units across order status (shipped, approved, in process, cancelled, rejected, backordered), freight cost, and a 7-day average delivery time at a 100% on-time delivery rate, measured against the due date because the fact table holds no delivered date."] },
      { heading: "Report Design", body: ["Designed a custom dark 'Sales Performance' theme applied consistently across all 5 report pages for a cohesive, presentation-ready look."] },
      { heading: "Key Insights", body: ["Canada and Northwest together generate over 55% of total sales, Bikes alone drives 80.5% of category revenue, and delivery performance holds at 100% on-time against the due date despite the order volume."] },
      { heading: "Business Recommendations", body: ["Prioritize account growth in Canada and Northwest given their outsized share of revenue, and diversify the category mix to reduce reliance on Bikes for the bulk of sales."] },
      { heading: "Conclusion", body: ["The result is a single, end-to-end Power BI suite that turns raw order data into a 5-page reporting system covering sales, product, territory, and operations performance."] }
    ],
    recommendations: [
      "Prioritize account growth in Canada and Northwest, which together generate over 55% of total sales",
      "Diversify the category mix given Bikes alone drives 80.5% of total sales"
    ]
  },
  {
    slug: "space-tourism-booking-dashboard",
    githubUrl: "https://github.com/AdhamrEDA11/space-tourism-bookings",
    type: "Python · Streamlit · Power BI",
    title: "Space Tourism Booking Dashboard",
    objective:
      "Analyze twelve years of generated space tourism booking data (2024–2035) to understand revenue drivers, customer segments, and provider performance.",
    description:
      "Built a Streamlit app for interactive, documented data cleaning against a SQL Server backend, then modeled the cleaned data in Power BI to analyze 12 years of generated booking records with launch dates spanning 2024 to 2035.",
    tools: ["Python", "Streamlit", "SQL Server", "Power BI", "DAX", "Data Modeling"],
    datasetScale: "9.02K bookings after cleaning",
    keyResultLabel: "Total Revenue",
    keyResultValue: "$306.09B",
    image: "/images/space-tourism-dashboard.png",
    gallery: [
      { src: "/images/spacetourism-gallery/powerbi-dashboard.png", caption: "Power BI dashboard — revenue, bookings and provider performance" },
      { src: "/images/spacetourism-gallery/notebook-raw-data.png", caption: "Raw booking data pulled from SQL Server via SQLAlchemy" },
      { src: "/images/spacetourism-gallery/notebook-distributions.png", caption: "Distribution of numeric features before cleaning" },
      { src: "/images/spacetourism-gallery/notebook-eda-functions.png", caption: "Reusable EDA and outlier-detection functions" }
    ],
    insights: [
      { label: "Total Revenue", value: "$306.09B" },
      { label: "Bookings Analyzed", value: "9.02K" },
      { label: "Top Customer Segment", value: "Age 36–45 (33%)" },
      { label: "Top Revenue Seat Class", value: "Economy Orbit — $140B" },
      { label: "Top Booking Channel", value: "Company Website — $138.18B" },
      { label: "Top Launch Provider", value: "SpaceX — $85.8B" },
      { label: "Average Ticket Price", value: "$33.93M" },
      { label: "Average Rating", value: "4.4 / 5" },
      { label: "Cancellation Rate", value: "12%" }
    ],
    workflow: [
      { group: "Python / Streamlit", items: ["Interactive Cleaning App", "IQR Outlier Detection", "Before/After EDA", "Data Validation"] },
      { group: "SQL Server", items: ["Source Extraction", "Cleaned Table Write-Back"] },
      { group: "Power BI", items: ["Data Modeling", "DAX Measures", "Interactive Dashboard", "Business Analysis"] }
    ],
    caseStudy: [
      {
        heading: "Business Context",
        body: [
          "Space tourism operators need to understand who is booking, which seat classes and channels drive revenue, and how providers compare — before committing budget to marketing and fleet capacity."
        ]
      },
      {
        heading: "Dataset Overview",
        body: [
          "Twelve years of generated booking records (launch dates 2024–2035), built to test the cleaning pipeline, covering seat class, launch provider, booking channel, customer age group, nationality, ratings, and cancellations."
        ]
      },
      {
        heading: "Data Cleaning",
        body: [
          "Built a self-contained Streamlit app that reads the raw bookings table directly from SQL Server, profiles it column by column, and applies a documented set of cleaning rules: range validation (e.g. age 18–90, health clearance 0–100), IQR-based outlier treatment on price and physiological fields, mixed-date-format parsing, and text standardization — before writing the cleaned table back to SQL Server."
        ]
      },
      {
        heading: "Exploratory Analysis",
        body: [
          "The same app renders before/after histograms, boxplots, countplots, and a correlation heatmap for every column, so the effect of each cleaning rule is visible rather than just asserted."
        ]
      },
      {
        heading: "Structural Missingness",
        body: [
          "Handled a real edge case explicitly: post-flight rating is only imputed for confirmed bookings whose flight has already happened — every other row is left missing on purpose, since a rating can't logically exist yet."
        ]
      },
      {
        heading: "Data Modeling",
        body: [
          "Structured the cleaned data into a Power BI model connecting bookings, providers, seat classes, and channels for flexible slicing by year, nationality, and launch site."
        ]
      },
      {
        heading: "DAX Measures",
        body: [
          "Built DAX measures for total revenue, average ticket price, cancellation rate, and revenue share by segment to power the interactive visuals."
        ]
      },
      {
        heading: "Dashboard Design",
        body: [
          "Designed a single-page interactive dashboard with slicers for year, nationality, and launch site, combining KPI cards, a revenue-by-month waterfall, and channel/provider breakdowns."
        ]
      },
      {
        heading: "Key Insights",
        body: [
          "Customers aged 36–45 are the largest segment at 33% of bookings. Economy Orbit is the highest-revenue seat class at $140B, and the company website outperforms travel agents and referrals as a booking channel."
        ]
      },
      {
        heading: "Business Recommendations",
        body: [
          "Prioritize the company website channel and the 36–45 age segment in marketing spend, and monitor the 12% cancellation rate for patterns tied to seat class or provider."
        ]
      },
      {
        heading: "Final Outcome",
        body: [
          "A validated, interactive Power BI dashboard that lets stakeholders explore $306.09B in analyzed revenue by provider, channel, seat class, and customer segment without touching raw data."
        ]
      }
    ],
    recommendations: [
      "Prioritize company-website acquisition — it outperforms every other channel",
      "Target the 36–45 age segment, the largest booking cohort",
      "Investigate the 12% cancellation rate by seat class and provider"
    ]
  },
  {
    slug: "services-branch-analysis",
    githubUrl: "https://github.com/AdhamrEDA11/services-branch-revenue-dashboard",
    type: "SQL Server · Power BI",
    title: "Services Branch Analysis",
    objective:
      "Understand service operations, revenue, and performance across regions, departments, and clients.",
    description:
      "Modeled a relational data structure in Power BI and combined SQL Server with Power BI to analyze service operations, revenue, and performance.",
    tools: ["SQL Server", "Power BI", "DAX"],
    datasetScale: "4 regions · 5 departments",
    keyResultLabel: "Total Revenue",
    keyResultValue: "$195.3M",
    image: "/images/services-branch-dashboard.png",
    gallery: [
      { src: "/images/services-branch-gallery/01-dashboard.png", caption: "The one-page report: four cards and four charts over 217K billed hours" },
      { src: "/images/services-branch-gallery/03-service-rows.png", caption: "Ten service rows, the columns the model is built from" },
      { src: "/images/services-branch-gallery/04-sql-server-diagram.png", caption: "The two tables and their relationship in SQL Server" },
      { src: "/images/services-branch-gallery/05-powerbi-model.png", caption: "The model as Power BI sees it, including the date table and the measures" }
    ],
    insights: [
      { label: "Total Revenue", value: "$195.3M" },
      { label: "Total Service Hours", value: "217K" },
      { label: "Regions Covered", value: "4" },
      { label: "Departments Covered", value: "5" }
    ],
    workflow: [
      { group: "SQL Server", items: ["Relational Schema", "Query Design", "Aggregations"] },
      { group: "Power BI", items: ["Data Modeling", "DAX Measures", "Client-Level Reporting"] }
    ],
    caseStudy: [
      { heading: "Business Problem", body: ["Leadership needed a consolidated view of revenue and service hours across regions, departments, and individual clients to spot performance gaps."] },
      { heading: "Data Structure", body: ["Modeled a relational structure in Power BI connecting clients, departments, regions, and revenue records sourced from SQL Server."] },
      { heading: "SQL Analysis", body: ["Wrote SQL Server queries to aggregate revenue and service hours by region, department, and client ahead of modeling."] },
      { heading: "Data Modeling", body: ["Built relationships between client, department, and region tables to support flexible cross-filtering in the dashboard."] },
      { heading: "DAX Measures", body: ["Created DAX measures for total revenue, revenue share by region, and monthly and quarterly trend comparisons."] },
      { heading: "Dashboard", body: ["Delivered an interactive dashboard covering revenue by region and department, client-level reporting, and monthly/quarterly trends."] },
      { heading: "Insights", body: ["Total revenue is 195.32M across 217K billed hours. Europe is 37.73% of it, then Americas 24.97%, Apac 24.96%, and Emea 12.34%.", "The five departments sit inside one percent of each other, 39.22M down to 38.86M, so the department chart says flat and nothing more.", "Monthly revenue stays between 14.9M and 17.2M across the twelve months of 2023, so the year chart is a flat line rather than a trend."] },
      { heading: "Recommendations", body: ["Use the client-level view to identify accounts contributing disproportionately to the 217K total service hours relative to revenue."] }
    ],
    recommendations: [
      "Review client accounts with high service hours relative to revenue",
      "Track quarterly trend shifts by region to inform staffing"
    ]
  },
  {
    slug: "superstore-sales-analysis",
    githubUrl: "https://github.com/AdhamrEDA11/superstore-python-sales-pipeline",
    type: "Python · Excel",
    title: "Superstore Sales Analysis",
    objective:
      "Identify sales, profit, regional, category, and discount-related patterns in a retail order dataset.",
    description:
      "Built an OOP-based Python pipeline (loading, cleaning, feature engineering, EDA, KPI reporting) alongside an interactive Excel dashboard to analyze 9,994 retail order lines.",
    tools: ["Python", "pandas", "matplotlib", "seaborn", "Excel"],
    datasetScale: "9,994 order lines · 5,009 orders",
    keyResultLabel: "Total Sales",
    keyResultValue: "$2.29M",
    image: "/images/superstore-gallery/excel-dashboard.png",
    gallery: [
      { src: "/images/superstore-gallery/excel-dashboard.png", caption: "Excel dashboard — sales & profit performance with slicers" },
      { src: "/images/superstore-gallery/notebook-raw-data.png", caption: "Python notebook — raw dataset structure and summary statistics" },
      { src: "/images/superstore-gallery/notebook-eda-classes.png", caption: "Object-oriented EDA pipeline (FeatureEngineer, EDAAnalyzer classes)" },
      { src: "/images/superstore-gallery/notebook-boxplot-chart.png", caption: "Profit distribution by category (outlier-aware boxplot)" },
      { src: "/images/superstore-gallery/notebook-scatter-chart.png", caption: "Sales vs. profit by category after outlier capping" },
      { src: "/images/superstore-gallery/cleaned-dataset-excel.png", caption: "Feature-engineered dataset exported from the pipeline" }
    ],
    insights: [
      { label: "Order lines", value: "9,994" },
      { label: "Total Sales (raw)", value: "$2.29M" },
      { label: "Total Profit (raw)", value: "$286K" },
      { label: "Profit Margin (after cleaning cap)", value: "11.45%" },
      { label: "Avg Discount (after cleaning cap)", value: "14%" },
      { label: "Avg Shipping (after cleaning cap)", value: "3.96 days" }
    ],
    workflow: [
      { group: "Python", items: ["OOP Data Pipeline", "Outlier Handling (IQR)", "Feature Engineering", "EDA & Visualization"] },
      { group: "Excel", items: ["Dashboard", "Slicers", "Pivot Tables"] }
    ],
    caseStudy: [
      { heading: "Problem", body: ["The business needed to understand where profit was being lost despite healthy sales volume across 9,994 order lines."] },
      { heading: "Data", body: ["A retail order dataset spanning region, category, ship mode, and discount level, with sales and profit recorded per line item across 5,009 unique orders."] },
      { heading: "Data Pipeline (Python)", body: ["Built a reusable, object-oriented pipeline in pandas: a loader class, a DataCleaner (missing-value imputation, deduplication, IQR-based outlier capping on sales, profit, discount and quantity), and a FeatureEngineer that added profit margin, shipping duration, and a sales-performance tier per order."] },
      { heading: "Statistical Analysis (Python)", body: ["On the cleaned, outlier-capped dataset: total sales of $1.40M, total profit of $160.6K, an 11.45% profit margin, a 14% average discount, and a 3.96-day average shipping time. Office Supplies led sales by category and the West led by region; Paper was the most profitable sub-category and Tables the least."] },
      { heading: "Exploratory Analysis", body: ["Used matplotlib and seaborn to visualize a correlation heatmap, sales and profit distributions, profit by category and sub-category, and sales-vs-profit relationships, plus an automated KPI report generator."] },
      { heading: "Dashboard (Excel)", body: ["Built a separate interactive Excel dashboard directly on the full raw dataset (9,994 order lines, $2.29M in sales, $286K in profit) with slicers for region, category, and ship mode, visualizing profit by category, profit by region, and profit trend over time."] },
      { heading: "Key Insights", body: ["On the raw dashboard data, profit turns negative once discounts exceed roughly 20–30%, and profit contribution varies substantially by region and category — consistent with the Python analysis showing Office Supplies and the West as the strongest performers."] },
      { heading: "Business Recommendations", body: ["Cap discounting in categories where profit erodes fastest, and reallocate focus toward regions and categories — like Office Supplies in the West — with stronger profit-to-sales ratios."] },
      { heading: "Conclusion", body: ["The result is a two-part deliverable: a reusable Python pipeline for outlier-aware statistical analysis, and a raw-data Excel dashboard for interactive, day-to-day exploration."] }
    ],
    recommendations: [
      "Cap discounts above the 20–30% band where profit turns negative",
      "Focus growth investment on the strongest profit-to-sales regions and categories"
    ]
  },
  {
    slug: "central-superstore-sales-analytics",
    githubUrl: "https://github.com/AdhamrEDA11/central-superstore-sql-warehouse",
    type: "SQL Server · T-SQL · Data Modeling",
    title: "Central Superstore Sales Analytics",
    objective:
      "Transform transactional Superstore data into a structured, reporting-ready analytical database using SQL Server.",
    description:
      "Designed a star-schema data warehouse in SQL Server for the Central Superstore dataset, with dimension and fact tables, deduplication, surrogate keys, indexing, KPI views, and stored procedures for reusable reporting.",
    tools: ["SQL Server", "T-SQL", "Data Modeling", "Analytical SQL"],
    datasetScale: "2,323 order lines · 1,175 orders · 629 customers",
    keyResultLabel: "Total Sales",
    keyResultValue: "$501.2K",
    image: "/images/centralsuperstore-gallery/star-schema.png",
    gallery: [
      { src: "/images/centralsuperstore-gallery/star-schema.png", caption: "Star-schema data model — FactSales linked to 5 dimension tables" },
      { src: "/images/centralsuperstore-gallery/ddl-dimensions.png", caption: "DDL for the date, customer, location and product dimensions" },
      { src: "/images/centralsuperstore-gallery/deduplication.png", caption: "Defensive deduplication with ROW_NUMBER() before loading dimensions" },
      { src: "/images/centralsuperstore-gallery/fact-load-indexing.png", caption: "Fact table load via multi-table JOIN, plus indexing for query performance" },
      { src: "/images/centralsuperstore-gallery/window-functions.png", caption: "Monthly sales trend with a running total via window functions" },
      { src: "/images/centralsuperstore-gallery/stored-procedures.png", caption: "Stored procedures for reusable KPI queries" }
    ],
    insights: [
      { label: "Total Sales", value: "$501.2K" },
      { label: "Total Profit", value: "$39.7K" },
      { label: "Profit Margin", value: "7.92%" },
      { label: "Orders", value: "1,175" },
      { label: "Customers", value: "629" },
      { label: "Products", value: "1,310" }
    ],
    workflow: [
      { group: "Data Modeling", items: ["Star Schema", "Fact/Dimension Tables", "Surrogate Keys", "Foreign Keys"] },
      { group: "T-SQL", items: ["CTEs & Window Functions", "Deduplication (ROW_NUMBER)", "Views", "Stored Procedures", "Indexing"] }
    ],
    caseStudy: [
      { heading: "Business Problem", body: ["Raw Central-region transactional data had no structured, query-friendly foundation for recurring sales, profitability, and customer reporting."] },
      { heading: "Data Modeling", body: ["Designed a star schema in SQL Server: a FactSales table (order, date, customer, location, product, and ship-mode keys, plus sales, quantity, discount, and profit) connected via foreign keys to DimDate, DimCustomer, DimLocation, DimProduct, and DimShipMode, each with an IDENTITY surrogate key."] },
      { heading: "Data Engineering", body: ["Generated a full date dimension from 2013 to 2017 with a recursive CTE, and defensively deduplicated customer and product records with ROW_NUMBER() before loading dimensions, since the same ID occasionally appeared with slightly different name text."] },
      { heading: "Fact Loading & Optimization", body: ["Populated FactSales by joining the source table to each dimension on its natural key to resolve surrogate keys, then added nonclustered indexes on the fact table's foreign-key columns to speed up downstream queries."] },
      { heading: "Analytical SQL", body: ["Wrote CTE-based monthly sales trends with running totals, year-over-year growth using LAG(), profitability classification with CASE, and top-customer and top-product analysis using window functions and aggregates."] },
      { heading: "KPI Layer", body: ["Built reusable views for profit margin by category, customer behavior by segment, and monthly sales/profit trends, plus stored procedures (usp_GetProfitMarginByCategory, usp_GetSalesTrendByYear, usp_GetTopCustomers) so the same KPIs can be re-run on demand."] },
      { heading: "Key Insights", body: ["Technology leads both sales ($170.4K) and profit ($33.7K) among the three categories, while Furniture is sold at an overall loss (-$2.9K) despite comparable sales volume ($163.8K) \u2014 a 7.92% blended profit margin across 1,175 orders."] },
      { heading: "Business Recommendations", body: ["Investigate Furniture's pricing and discount structure given its negative profit despite strong sales volume, and prioritize Technology for continued investment given its outsized profit contribution."] },
      { heading: "Conclusion", body: ["The result is a proper analytical database \u2014 not just a query \u2014 where sales, profitability, and customer insight can be pulled repeatedly through views and stored procedures instead of rebuilt from scratch each time."] }
    ],
    recommendations: [
      "Review Furniture's discounting and cost structure \u2014 it sells nearly as much as Technology but loses money overall",
      "Prioritize Technology for continued investment given its outsized share of total profit"
    ]
  },
  {
    slug: "car-inventory-sales-dashboard",
    githubUrl: "https://github.com/AdhamrEDA11/car-inventory-sales-dashboard",
    type: "Excel · PivotTable · Power Query",
    title: "Car Inventory & Sales Dashboard",
    objective:
      "Answer what is in stock, what has sold, what it earned, and what is still sitting on the lot, from one 1,000-vehicle workbook.",
    description:
      "One Excel workbook over 1,000 vehicle records: six sheets, 1,788 worksheet formulas, a PivotTable and 36 charts that answer what is in stock, what has sold, what it earned and what is still sitting on the lot.",
    tools: ["Excel", "PivotTable", "Power Query", "Dynamic Arrays"],
    datasetScale: "1,000 vehicles · 24 fields · model years 2019–2025",
    keyResultLabel: "Revenue on Sold Units",
    keyResultValue: "$27.4M",
    image: "/images/car-inventory-dashboard.png",
    gallery: [
      { src: "/images/car-inventory-dashboard.png", caption: "The dashboard sheet: KPIs, brand performance, regional breakdown and sales trends" },
      { src: "/images/car-inventory-gallery/key-metrics.png", caption: "Key metrics and the workbook guide: 1,000 vehicles, 575 sold, $27,365,500 revenue, $9,127,800 profit" },
      { src: "/images/car-inventory-gallery/pivot.png", caption: "The PivotTable behind the dashboard, by brand and status" }
    ],
    insights: [
      { label: "Vehicles", value: "1,000" },
      { label: "Sold", value: "575" },
      { label: "Revenue on Sold", value: "$27.4M" },
      { label: "Realised Profit", value: "$9.13M" },
      { label: "Margin", value: "33.4%" },
      { label: "Still Held", value: "425" }
    ],
    workflow: [
      { group: "Excel", items: ["Worksheet Formulas", "Dynamic Arrays", "PivotTable", "Power Query"] },
      { group: "Reporting", items: ["36 Charts", "6 Sheets", "Live KPI Cards"] }
    ],
    caseStudy: [
      { heading: "Business Problem", body: ["A dealership needs four answers from one workbook: what is in stock, what has sold, what it earned, and what is still sitting on the lot."] },
      { heading: "The Workbook", body: ["Six sheets over 1,000 vehicle records and 24 fields, model years 2019 to 2025: 1,788 worksheet formulas, a PivotTable built on the Excel Data Model, four Power Query connections and 36 charts."] },
      { heading: "What It Found", body: ["575 of the 1,000 vehicles sold, a 57.5% sell-through, for $27,365,500 of revenue and $9,127,800 of realised profit at a 33.4% margin. The other 425 units are still held, $13,881,800 of stock at cost."] },
      { heading: "A Known Defect", body: ["The dashboard's margin figure reads 67% while the data behind it gives 33.4%. The repository's document shows why and which cell to fix, and this page reports the workbook as it is rather than quietly correcting the number."] }
    ],
    recommendations: [
      "Correct the margin cell the dashboard reads before the workbook is circulated, so the page and the data agree",
      "Work the 425 held units, which carry $13,881,800 of stock at cost and no revenue"
    ]
  }
];

export const skillCategories = [
  {
    category: "Python",
    groups: [
      {
        title: "Core Libraries for Data Analysis:",
        items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"]
      },
      {
        title: "Web Scraping:",
        items: ["Beautiful Soup", "Scrapy"]
      }
    ]
  },
  {
    category: "Power BI",
    groups: [
      {
        title: "Key Skills:",
        items: [
          "Power Query",
          "Data Modeling",
          "Data Visualization",
          "Connecting to Multiple Data Sources"
        ]
      }
    ]
  },
  {
    category: "Looker",
    groups: [
      {
        title: "Key Skills:",
        items: [
          "Data Visualization",
          "Interactive Dashboards",
          "Connecting to Multiple Data Sources"
        ]
      }
    ]
  },
  {
    category: "SQL",
    groups: [
      {
        title: "Key Expertise:",
        items: [
          "DML (Data Manipulation Language)",
          "DDL (Data Definition Language)",
          "Window Functions",
          "Date & Time Functions",
          "Aggregation and Joins",
          "Writing complex queries for data extraction, transformation, and analysis"
        ]
      }
    ]
  },
  {
    category: "Excel",
    groups: [
      {
        title: "Key Expertise:",
        items: [
          "Complex Formulas",
          "Pivot Tables",
          "Power Query",
          "Power Pivot",
          "Data Visualization",
          "Transforming and analyzing data efficiently"
        ]
      }
    ]
  },
  {
    category: "Statistics",
    groups: [
      {
        title: "Key Expertise:",
        items: [
          "Descriptive Statistics: Measures of Frequency & Dispersion, Measures of Central Tendency & Position"
        ]
      }
    ]
  }
];

export const workflowSteps = [
  { step: "01", title: "Understand the Business Problem" },
  { step: "02", title: "Collect & Inspect Data" },
  { step: "03", title: "Clean & Validate" },
  { step: "04", title: "Explore & Analyze" },
  { step: "05", title: "Model Data" },
  { step: "06", title: "Build KPIs" },
  { step: "07", title: "Visualize Insights" },
  { step: "08", title: "Communicate Recommendations" }
];

export const experience = [
  {
    role: "Data Analyst Intern",
    period: "Jul 2026 – 11 Dec 2026",
    location: "Cairo, Egypt · Hybrid",
    org: "Digital Egypt Pioneers Initiative (DEPI)",
    points: [
      "Applied statistical analysis techniques on retail and service datasets using Python (pandas), producing cleaned, analysis-ready datasets.",
      "Performed exploratory data analysis and business reporting using SQL and Excel, translating raw data into structured summaries for stakeholder review."
    ]
  },
  {
    role: "Workers Supervisor & HR Document Reviewer",
    period: "Summers 2024 – 2026",
    location: "10th of Ramadan City, Egypt · Seasonal",
    org: "Rotos",
    points: [
      "Supervised factory workers during seasonal shifts (~3 months per year), coordinating daily tasks and ensuring workflow discipline.",
      "Reviewed and organized HR documentation and worker records, supporting accurate administrative record-keeping."
    ]
  }
];

export const education = {
  degree: "B.Sc. in Computer Science and Artificial Intelligence",
  school: "Benha University",
  location: "Benha, Egypt",
  status: "In Progress",
  cgpa: "3.2",
  grade: "Very Good"
};

export const certifications = [
  {
    title: "IBM Data Analyst Professional Certificate",
    issuer: "IBM",
    date: "Issued Dec 2026",
    extra: "11 courses · Professional Certificate",
    recipient: "Adham Reda Ghazi Shaaban",
    image: "/images/certifications/ibm-data-analyst-professional-certificate.webp",
    verifyUrl: "https://coursera.org/verify/professional-cert/ZQGW8NMG2J1Y"
  },
  {
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    date: "Issued Dec 2026",
    extra: "9 courses · Professional Certificate",
    recipient: "Adham Reda Ghazi Shaaban",
    image: "/images/certifications/google-data-analytics-professional-certificate.webp",
    verifyUrl: "https://coursera.org/verify/professional-cert/NFJFSIL70T30"
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "IBM / CognitiveClass.ai",
    date: "Issued Aug 2026",
    credentialId: "DB0101EN",
    image: "/images/certifications/ibm-sql-relational-databases.png",
    verifyUrl: "https://courses.cognitiveclass.ai/certificates/1c58bf806b9547238e7397436106360f"
  },
  {
    title: "Oracle Fusion AI Agent Studio Foundations Associate",
    issuer: "Oracle",
    date: "Issued Aug 2026",
    extra: "Score: 98%",
    credentialId: "1Z0-1145-1",
    image: "/images/certifications/oracle-foundations-associate.png"
  },
  {
    title: "Data Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "Issued Aug 2026",
    topics: ["Data Analysis", "Data Visualization", "Data Cleaning"],
    image: "/images/certifications/ibm-data-fundamentals.png",
    verifyUrl: "https://www.credly.com/badges/60621dc3-eba2-4ed2-a46c-41a7826c4230"
  },
  {
    title: "Prepare Data for Looker Dashboards and Reports",
    issuer: "Google Cloud · Skill badge",
    date: "Issued Nov 2026",
    recipient: "Adham Reda",
    image: "/images/certifications/looker-award-full.svg",
    verifyUrl: "https://www.credly.com/go/RPBTsaALHgNVIMVVeNt6yg"
  },
  {
    title: "Foundations: Data, Data, Everywhere",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-foundations-data-everywhere.webp",
    verifyUrl: "https://coursera.org/verify/KGL8F5H3BJ64"
  },
  {
    title: "Ask Questions to Make Data-Driven Decisions",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-ask-questions-data-driven-decisions.webp",
    verifyUrl: "https://coursera.org/verify/BGGSBHCFZJJ5"
  },
  {
    title: "Prepare Data for Exploration",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-prepare-data-for-exploration.webp",
    verifyUrl: "https://coursera.org/verify/C0BI3M1SXO0L"
  },
  {
    title: "Process Data from Dirty to Clean",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-process-data-dirty-to-clean.webp",
    verifyUrl: "https://coursera.org/verify/54KADTGOTJ2D"
  },
  {
    title: "Analyze Data to Answer Questions",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-analyze-data-to-answer-questions.webp",
    verifyUrl: "https://coursera.org/verify/VYBIWN4ERSLM"
  },
  {
    title: "Share Data Through the Art of Visualization",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-share-data-art-of-visualization.webp",
    verifyUrl: "https://coursera.org/verify/2XLV8PLJFMBA"
  },
  {
    title: "Introduction to Data Analysis Using Python",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-introduction-to-data-analysis-python.webp",
    verifyUrl: "https://coursera.org/verify/6E0YIW1I02TQ"
  },
  {
    title: "Google Data Analytics Capstone: Complete a Case Study",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-data-analytics-capstone.webp",
    verifyUrl: "https://coursera.org/verify/WCB1SM1DH5UP"
  },
  {
    title: "Accelerate Your Job Search with AI",
    issuer: "Google",
    date: "Issued Dec 2026",
    image: "/images/certifications/google-accelerate-job-search-with-ai.webp",
    verifyUrl: "https://coursera.org/verify/PPCW0YGMOW23"
  },
  {
    title: "Data Analytics Foundations: Turn Data into Insights",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-data-analytics-foundations.webp",
    verifyUrl: "https://coursera.org/verify/27BSJD5TRC6A"
  },
  {
    title: "Excel for Data Analysis: Essential Skills & Techniques",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-excel-for-data-analysis.webp",
    verifyUrl: "https://coursera.org/verify/0DK2SWX3XAPM"
  },
  {
    title: "Data Visualization and Dashboards with Excel and Cognos",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-data-visualization-dashboards-excel-cognos.webp",
    verifyUrl: "https://coursera.org/verify/DJMWJK3CAAS1"
  },
  {
    title: "Python for Data Science & AI: Hands-On Development",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-python-for-data-science-ai.webp",
    verifyUrl: "https://coursera.org/verify/KZE99WUTLCQR"
  },
  {
    title: "Python Project for Data Science",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-python-project-for-data-science.webp",
    verifyUrl: "https://coursera.org/verify/ZYHWFVC34W76"
  },
  {
    title: "Databases and SQL for Data Science with Python",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-databases-and-sql-for-data-science.webp",
    verifyUrl: "https://coursera.org/verify/B0WB1DTB1E6A"
  },
  {
    title: "Data Analysis with Python: From Raw Data to Insights",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-data-analysis-with-python.webp",
    verifyUrl: "https://coursera.org/verify/5H2OEM7QBWGE"
  },
  {
    title: "Data Visualization with Python: Hands-On Projects",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-data-visualization-with-python.webp",
    verifyUrl: "https://coursera.org/verify/HM89FW0N4VKQ"
  },
  {
    title: "IBM Data Analyst Capstone Project",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-data-analyst-capstone.webp",
    verifyUrl: "https://coursera.org/verify/6947A9MBY4ZM"
  },
  {
    title: "Generative AI: Enhance your Data Analytics Career",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-generative-ai-data-analytics-career.webp",
    verifyUrl: "https://coursera.org/verify/1OWPTGRCESOE"
  },
  {
    title: "Data Analyst Career Guide and Interview Preparation",
    issuer: "IBM",
    date: "Issued Dec 2026",
    image: "/images/certifications/ibm-data-analyst-career-guide.webp",
    verifyUrl: "https://coursera.org/verify/X54UDPU6QNFF"
  }
];

export const heroStats = [
  { value: String(projects.length), label: "End-to-End Analytics Projects" },
  { value: "5", label: "Core Analytics Tools" },
  { value: String(certifications.length), label: "Certifications Earned" },
  { value: "Power BI · SQL · Python · Excel · Looker", label: "Toolkit" }
];

export const platforms = [
  {
    name: "Khamsat",
    href: "https://khamsat.com/user/adham_reda77",
    logo: "/images/freelance/khamsat.svg",
    width: 955,
    height: 200,
    accent: "#efa810"
  },
  {
    name: "Mostaql",
    href: "https://mostaql.com/u/Adham_re77",
    logo: "/images/freelance/mostaql.svg",
    width: 414,
    height: 122,
    accent: "#2386c8"
  },
  {
    name: "Kafiil",
    href: "https://kafiil.com/u/adham_reda3",
    logo: "/images/freelance/kafiil.svg",
    width: 1024,
    height: 294,
    accent: "#1dbf73"
  },
  {
    name: "Nafezly",
    href: "https://nafezly.com/u/adham_reda77",
    logo: "/images/freelance/nafezly.svg",
    width: 269,
    height: 95,
    accent: "#0194fe"
  },
  {
    name: "Topcoder",
    href: "https://www.topcoder.com/members/adhamre757",
    logo: "/images/freelance/topcoder.svg",
    width: 202,
    height: 64,
    accent: "#2BA9E0"
  },
  {
    name: "Fiverr",
    href: "https://www.fiverr.com/adhamreda_data",
    logo: "/images/freelance/fiverr.svg",
    width: 400,
    height: 121,
    accent: "#1dbf73"
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/freelancers/~01f8a92a012f5a8267",
    logo: "/images/freelance/upwork.svg",
    width: 388,
    height: 120,
    accent: "#14a800"
  }
];

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Certifications", href: "/#certifications" },
  { label: "Contact", href: "/#contact" }
];


