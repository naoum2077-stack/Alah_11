// Antigravity AI Forex Trading Application
// Professional Trading Analysis with Technical Indicators

class ForexAnalyzer {
    constructor() {
        this.apiKey = localStorage.getItem('twelveDataApiKey') || 'c076a80b6145420096fe0cf9010a3555';
        this.baseUrl = 'https://api.twelvedata.com';
        this.currentAnalysis = null;
        this.chartWidget = null;
        this.initializeUI();
    }

    initializeUI() {
        // Load saved API key
        const apiKeyInput = document.getElementById('apiKey');
        if (apiKeyInput) {
            apiKeyInput.value = this.apiKey;
        }

        // Event Listeners
        document.getElementById('analyzeBtn').addEventListener('click', () => this.performAnalysis());
        document.getElementById('saveApiBtn').addEventListener('click', () => this.saveApiKey());

        // Clear analysis on pair/timeframe change
        document.getElementById('currencyPair').addEventListener('change', () => this.clearAnalysis());
        document.getElementById('timeframe').addEventListener('change', () => this.clearAnalysis());

        this.updateStatus('Ready', 'ready');
    }

    saveApiKey() {
        const apiKey = document.getElementById('apiKey').value.trim();
        if (apiKey) {
            this.apiKey = apiKey;
            localStorage.setItem('twelveDataApiKey', apiKey);
            this.showNotification('API Key saved successfully!', 'success');
        }
    }

    clearAnalysis() {
        const resultsSection = document.getElementById('resultsSection');
        if (resultsSection) {
            resultsSection.style.display = 'none';
        }
        this.currentAnalysis = null;
    }

    async performAnalysis() {
        const pair = document.getElementById('currencyPair').value;
        const timeframe = document.getElementById('timeframe').value;

        this.showLoading(true);
        this.updateStatus('Fetching market data...', 'analyzing');

        try {
            // Fetch time series data
            const timeSeriesData = await this.fetchTimeSeries(pair, timeframe);

            if (!timeSeriesData || timeSeriesData.length < 50) {
                throw new Error('Insufficient data for analysis');
            }

            this.updateStatus('Calculating technical indicators...', 'analyzing');

            // Get timeframe-specific settings
            const settings = this.getTimeframeSettings(timeframe);

            // Calculate all technical indicators
            const indicators = {
                mfi: await this.calculateMFI(timeSeriesData, settings.mfiPeriod),
                rsi: await this.calculateRSI(timeSeriesData, settings.rsiPeriod),
                ema: await this.calculateEMA(timeSeriesData, settings.emaFast, settings.emaSlow),
                stochastic: await this.calculateStochastic(timeSeriesData, settings.stochPeriod),
                atr: await this.calculateATR(timeSeriesData, settings.atrPeriod),
                adx: await this.calculateADX(timeSeriesData, settings.adxPeriod)
            };

            // Get latest price data
            const latestCandle = timeSeriesData[0];
            const priceData = {
                open: parseFloat(latestCandle.open),
                high: parseFloat(latestCandle.high),
                low: parseFloat(latestCandle.low),
                close: parseFloat(latestCandle.close)
            };

            this.updateStatus('Generating AI trading signal...', 'analyzing');

            // Generate professional trading signal
            const signal = this.generateTradingSignal(indicators, priceData, timeSeriesData);

            // Display results
            this.displayResults(indicators, priceData, signal);

            this.updateStatus('Analysis Complete', 'ready');
            this.showLoading(false);

        } catch (error) {
            console.error('Analysis error:', error);
            this.showNotification(`Error: ${error.message}`, 'error');
            this.updateStatus('Error occurred', 'error');
            this.showLoading(false);
        }
    }

    getTimeframeSettings(timeframe) {
        const settingsMap = {
            '1min': { rsiPeriod: 9, emaFast: 5, emaSlow: 13, stochPeriod: 5, mfiPeriod: 10, atrPeriod: 10, adxPeriod: 10 },
            '5min': { rsiPeriod: 11, emaFast: 8, emaSlow: 21, stochPeriod: 8, mfiPeriod: 12, atrPeriod: 12, adxPeriod: 12 },
            '15min': { rsiPeriod: 14, emaFast: 9, emaSlow: 21, stochPeriod: 14, mfiPeriod: 14, atrPeriod: 14, adxPeriod: 14 },
            '30min': { rsiPeriod: 14, emaFast: 12, emaSlow: 26, stochPeriod: 14, mfiPeriod: 14, atrPeriod: 14, adxPeriod: 14 },
            '45min': { rsiPeriod: 14, emaFast: 12, emaSlow: 26, stochPeriod: 14, mfiPeriod: 14, atrPeriod: 14, adxPeriod: 14 },
            '1h': { rsiPeriod: 14, emaFast: 12, emaSlow: 26, stochPeriod: 14, mfiPeriod: 14, atrPeriod: 14, adxPeriod: 14 },
            '2h': { rsiPeriod: 14, emaFast: 21, emaSlow: 50, stochPeriod: 14, mfiPeriod: 14, atrPeriod: 14, adxPeriod: 14 },
            '4h': { rsiPeriod: 14, emaFast: 21, emaSlow: 50, stochPeriod: 14, mfiPeriod: 14, atrPeriod: 14, adxPeriod: 14 },
            '1day': { rsiPeriod: 14, emaFast: 50, emaSlow: 200, stochPeriod: 14, mfiPeriod: 14, atrPeriod: 14, adxPeriod: 14 },
            '1week': { rsiPeriod: 14, emaFast: 50, emaSlow: 200, stochPeriod: 14, mfiPeriod: 14, atrPeriod: 14, adxPeriod: 14 }
        };
        return settingsMap[timeframe] || settingsMap['15min'];
    }

    async fetchTimeSeries(pair, interval) {
        const symbol = pair; // Keep the slash in the symbol (e.g., EUR/USD)
        const url = `${this.baseUrl}/time_series?symbol=${symbol}&interval=${interval}&apikey=${this.apiKey}&outputsize=100`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.status === 'error') {
            throw new Error(data.message || 'API Error');
        }

        return data.values || [];
    }

    // Technical Indicator Calculations

    calculateMFI(data, period = 14) {
        if (data.length < period) return { value: 0, status: 'Insufficient data' };

        let positiveFlow = 0;
        let negativeFlow = 0;

        for (let i = 0; i < period; i++) {
            const candle = data[i];
            const prevCandle = data[i + 1];

            const typicalPrice = (parseFloat(candle.high) + parseFloat(candle.low) + parseFloat(candle.close)) / 3;
            const prevTypicalPrice = (parseFloat(prevCandle.high) + parseFloat(prevCandle.low) + parseFloat(prevCandle.close)) / 3;
            const moneyFlow = typicalPrice * parseFloat(candle.volume || 1000);

            if (typicalPrice > prevTypicalPrice) {
                positiveFlow += moneyFlow;
            } else {
                negativeFlow += moneyFlow;
            }
        }

        const moneyFlowRatio = positiveFlow / (negativeFlow || 1);
        const mfi = 100 - (100 / (1 + moneyFlowRatio));

        let status = 'Neutral';
        if (mfi > 80) status = 'Overbought';
        else if (mfi < 20) status = 'Oversold';
        else if (mfi > 60) status = 'Bullish Pressure';
        else if (mfi < 40) status = 'Bearish Pressure';

        return { value: mfi.toFixed(2), status, raw: mfi };
    }

    calculateRSI(data, period = 14) {
        if (data.length < period + 1) return { value: 0, status: 'Insufficient data' };

        let gains = 0;
        let losses = 0;

        for (let i = 0; i < period; i++) {
            const change = parseFloat(data[i].close) - parseFloat(data[i + 1].close);
            if (change > 0) gains += change;
            else losses += Math.abs(change);
        }

        const avgGain = gains / period;
        const avgLoss = losses / period;
        const rs = avgGain / (avgLoss || 0.0001);
        const rsi = 100 - (100 / (1 + rs));

        let status = 'Neutral';
        if (rsi > 70) status = 'Overbought';
        else if (rsi < 30) status = 'Oversold';
        else if (rsi > 50) status = 'Bullish Momentum';
        else if (rsi < 50) status = 'Bearish Momentum';

        return { value: rsi.toFixed(2), status, raw: rsi };
    }

    calculateEMA(data, fastPeriod = 12, slowPeriod = 26) {
        const fastEMA = this.computeEMA(data, fastPeriod);
        const slowEMA = this.computeEMA(data, slowPeriod);

        let trend = 'Neutral';
        let status = 'No clear trend';

        if (fastEMA > slowEMA) {
            trend = 'Bullish';
            status = `Uptrend (${fastPeriod} EMA > ${slowPeriod} EMA)`;
        } else if (fastEMA < slowEMA) {
            trend = 'Bearish';
            status = `Downtrend (${fastPeriod} EMA < ${slowPeriod} EMA)`;
        }

        return {
            value: trend,
            status,
            fast: fastEMA.toFixed(5),
            slow: slowEMA.toFixed(5),
            raw: { fast: fastEMA, slow: slowEMA }
        };
    }

    computeEMA(data, period) {
        if (data.length < period) return 0;

        const multiplier = 2 / (period + 1);
        let ema = parseFloat(data[period - 1].close);

        for (let i = period - 2; i >= 0; i--) {
            const close = parseFloat(data[i].close);
            ema = (close - ema) * multiplier + ema;
        }

        return ema;
    }

    calculateStochastic(data, period = 14) {
        if (data.length < period) return { value: 0, status: 'Insufficient data' };

        const closes = [];
        let highestHigh = -Infinity;
        let lowestLow = Infinity;

        for (let i = 0; i < period; i++) {
            const high = parseFloat(data[i].high);
            const low = parseFloat(data[i].low);
            closes.push(parseFloat(data[i].close));

            if (high > highestHigh) highestHigh = high;
            if (low < lowestLow) lowestLow = low;
        }

        const currentClose = closes[0];
        const stochK = ((currentClose - lowestLow) / (highestHigh - lowestLow || 1)) * 100;

        let status = 'Neutral';
        if (stochK > 80) status = 'Overbought';
        else if (stochK < 20) status = 'Oversold';
        else if (stochK > 50) status = 'Bullish';
        else status = 'Bearish';

        return { value: stochK.toFixed(2), status, raw: stochK };
    }

    calculateATR(data, period = 14) {
        if (data.length < period + 1) return { value: 0, status: 'Insufficient data' };

        let trSum = 0;

        for (let i = 0; i < period; i++) {
            const high = parseFloat(data[i].high);
            const low = parseFloat(data[i].low);
            const prevClose = parseFloat(data[i + 1].close);

            const tr = Math.max(
                high - low,
                Math.abs(high - prevClose),
                Math.abs(low - prevClose)
            );

            trSum += tr;
        }

        const atr = trSum / period;
        const currentPrice = parseFloat(data[0].close);
        const volatilityPercent = (atr / currentPrice) * 100;

        let status = 'Normal Volatility';
        if (volatilityPercent > 2) status = 'High Volatility';
        else if (volatilityPercent < 0.5) status = 'Low Volatility';

        return { value: atr.toFixed(5), status, percent: volatilityPercent.toFixed(2), raw: atr };
    }

    calculateADX(data, period = 14) {
        if (data.length < period + 1) return { value: 0, status: 'Insufficient data' };

        let plusDM = 0;
        let minusDM = 0;
        let tr = 0;

        for (let i = 0; i < period; i++) {
            const high = parseFloat(data[i].high);
            const low = parseFloat(data[i].low);
            const prevHigh = parseFloat(data[i + 1].high);
            const prevLow = parseFloat(data[i + 1].low);
            const prevClose = parseFloat(data[i + 1].close);

            const highDiff = high - prevHigh;
            const lowDiff = prevLow - low;

            if (highDiff > lowDiff && highDiff > 0) {
                plusDM += highDiff;
            }
            if (lowDiff > highDiff && lowDiff > 0) {
                minusDM += lowDiff;
            }

            const trueRange = Math.max(
                high - low,
                Math.abs(high - prevClose),
                Math.abs(low - prevClose)
            );
            tr += trueRange;
        }

        const plusDI = (plusDM / tr) * 100;
        const minusDI = (minusDM / tr) * 100;
        const dx = Math.abs(plusDI - minusDI) / (plusDI + minusDI || 1) * 100;
        const adx = dx; // Simplified ADX

        let status = 'Weak Trend';
        if (adx > 50) status = 'Very Strong Trend';
        else if (adx > 25) status = 'Strong Trend';
        else if (adx > 20) status = 'Trending';

        return { value: adx.toFixed(2), status, plusDI: plusDI.toFixed(2), minusDI: minusDI.toFixed(2), raw: adx };
    }

    // AI Trading Signal Generation
    generateTradingSignal(indicators, priceData, timeSeriesData) {
        let bullishPoints = 0;
        let bearishPoints = 0;
        let reasoning = [];

        // MFI Analysis
        if (indicators.mfi.raw < 30) {
            bullishPoints += 15;
            reasoning.push('✓ MFI shows oversold conditions (buying pressure expected)');
        } else if (indicators.mfi.raw > 70) {
            bearishPoints += 15;
            reasoning.push('✓ MFI shows overbought conditions (selling pressure expected)');
        } else if (indicators.mfi.raw > 50) {
            bullishPoints += 5;
            reasoning.push('• MFI indicates positive money flow');
        } else {
            bearishPoints += 5;
            reasoning.push('• MFI indicates negative money flow');
        }

        // RSI Analysis
        if (indicators.rsi.raw < 30) {
            bullishPoints += 15;
            reasoning.push('✓ RSI oversold - strong buy signal');
        } else if (indicators.rsi.raw > 70) {
            bearishPoints += 15;
            reasoning.push('✓ RSI overbought - strong sell signal');
        } else if (indicators.rsi.raw > 50) {
            bullishPoints += 8;
            reasoning.push('• RSI shows bullish momentum');
        } else {
            bearishPoints += 8;
            reasoning.push('• RSI shows bearish momentum');
        }

        // EMA Trend Analysis
        if (indicators.ema.raw.fast > indicators.ema.raw.slow) {
            bullishPoints += 20;
            reasoning.push('✓ EMA alignment confirms uptrend');
        } else {
            bearishPoints += 20;
            reasoning.push('✓ EMA alignment confirms downtrend');
        }

        // Check if price is above/below EMAs
        if (priceData.close > indicators.ema.raw.fast) {
            bullishPoints += 10;
            reasoning.push('• Price trading above fast EMA');
        } else {
            bearishPoints += 10;
            reasoning.push('• Price trading below fast EMA');
        }

        // Stochastic Analysis
        if (indicators.stochastic.raw < 20) {
            bullishPoints += 12;
            reasoning.push('✓ Stochastic oversold - reversal potential');
        } else if (indicators.stochastic.raw > 80) {
            bearishPoints += 12;
            reasoning.push('✓ Stochastic overbought - reversal potential');
        } else if (indicators.stochastic.raw > 50) {
            bullishPoints += 5;
        } else {
            bearishPoints += 5;
        }

        // ADX Trend Strength
        if (indicators.adx.raw > 25) {
            if (bullishPoints > bearishPoints) {
                bullishPoints += 15;
                reasoning.push('✓ Strong trend strength supports bullish move');
            } else {
                bearishPoints += 15;
                reasoning.push('✓ Strong trend strength supports bearish move');
            }
        } else {
            reasoning.push('• Weak trend - market consolidation');
        }

        // ATR Risk Assessment
        const volatility = parseFloat(indicators.atr.percent);
        if (volatility > 2) {
            reasoning.push('⚠ High volatility - increased risk');
        } else if (volatility < 0.5) {
            reasoning.push('• Low volatility - reduced risk');
        }

        // Price Action Confirmation
        const recentCandles = timeSeriesData.slice(0, 3);
        let bullishCandles = 0;
        let bearishCandles = 0;

        recentCandles.forEach(candle => {
            if (parseFloat(candle.close) > parseFloat(candle.open)) bullishCandles++;
            else bearishCandles++;
        });

        if (bullishCandles > bearishCandles) {
            bullishPoints += 8;
            reasoning.push('• Recent price action is bullish');
        } else if (bearishCandles > bullishCandles) {
            bearishPoints += 8;
            reasoning.push('• Recent price action is bearish');
        }

        // Calculate confidence and determine signal
        const totalPoints = bullishPoints + bearishPoints;
        let confidence = 0;
        let signal = 'WAIT';
        let signalClass = 'wait';

        if (bullishPoints > bearishPoints) {
            confidence = (bullishPoints / totalPoints) * 100;
            if (confidence >= 60) {
                signal = 'BUY';
                signalClass = 'buy';
                reasoning.unshift('🎯 STRONG BUY SIGNAL - Multiple bullish indicators aligned');
            } else {
                signal = 'WAIT';
                reasoning.unshift('⏸ Weak bullish signals - waiting for better entry');
            }
        } else if (bearishPoints > bullishPoints) {
            confidence = (bearishPoints / totalPoints) * 100;
            if (confidence >= 60) {
                signal = 'SELL';
                signalClass = 'sell';
                reasoning.unshift('🎯 STRONG SELL SIGNAL - Multiple bearish indicators aligned');
            } else {
                signal = 'WAIT';
                reasoning.unshift('⏸ Weak bearish signals - waiting for better entry');
            }
        } else {
            confidence = 50;
            reasoning.unshift('⏸ NEUTRAL MARKET - No clear directional bias');
        }

        return {
            signal,
            signalClass,
            confidence: Math.round(confidence),
            reasoning: reasoning.join('\n'),
            bullishPoints,
            bearishPoints
        };
    }

    displayResults(indicators, priceData, signal) {
        // Show results section
        document.getElementById('resultsSection').style.display = 'block';

        // Update signal card
        const signalBadge = document.getElementById('signalBadge');
        signalBadge.textContent = signal.signal;
        signalBadge.className = `signal-badge ${signal.signalClass}`;

        // Update confidence
        document.getElementById('confidencePercent').textContent = `${signal.confidence}%`;
        const confidenceFill = document.getElementById('confidenceFill');
        confidenceFill.style.width = `${signal.confidence}%`;

        // Update reasoning
        document.getElementById('reasoningText').textContent = signal.reasoning;

        // Update indicators
        document.getElementById('mfiValue').textContent = indicators.mfi.value;
        document.getElementById('mfiStatus').textContent = indicators.mfi.status;

        document.getElementById('rsiValue').textContent = indicators.rsi.value;
        document.getElementById('rsiStatus').textContent = indicators.rsi.status;

        document.getElementById('emaValue').textContent = indicators.ema.value;
        document.getElementById('emaStatus').textContent = indicators.ema.status;

        document.getElementById('stochValue').textContent = indicators.stochastic.value;
        document.getElementById('stochStatus').textContent = indicators.stochastic.status;

        document.getElementById('atrValue').textContent = indicators.atr.value;
        document.getElementById('atrStatus').textContent = `${indicators.atr.status} (${indicators.atr.percent}%)`;

        document.getElementById('adxValue').textContent = indicators.adx.value;
        document.getElementById('adxStatus').textContent = indicators.adx.status;

        // Update price data
        document.getElementById('priceOpen').textContent = priceData.open.toFixed(5);
        document.getElementById('priceHigh').textContent = priceData.high.toFixed(5);
        document.getElementById('priceLow').textContent = priceData.low.toFixed(5);
        document.getElementById('priceClose').textContent = priceData.close.toFixed(5);

        // Load TradingView chart
        const pair = document.getElementById('currencyPair').value;
        const timeframe = document.getElementById('timeframe').value;
        this.loadTradingViewChart(pair, timeframe);

        // Scroll to results
        document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });

        // Trigger window resize to ensure proper chart sizing
        setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 100);
    }

    showLoading(show) {
        document.getElementById('loadingSpinner').style.display = show ? 'flex' : 'none';
        document.getElementById('analyzeBtn').disabled = show;
    }

    updateStatus(text, type = 'ready') {
        document.getElementById('statusText').textContent = text;
        const indicator = document.getElementById('statusIndicator');

        indicator.className = 'status-indicator';
        if (type === 'analyzing') {
            indicator.classList.add('analyzing');
        } else if (type === 'error') {
            indicator.classList.add('error');
        }
    }

    loadTradingViewChart(pair, interval) {
        // Load TradingView library if not already loaded
        if (!window.TradingView) {
            const script = document.createElement('script');
            script.src = 'https://s3.tradingview.com/tv.js';
            script.async = true;
            script.onload = () => this.initializeTradingViewChart(pair, interval);
            document.head.appendChild(script);
        } else {
            this.initializeTradingViewChart(pair, interval);
        }
    }

    initializeTradingViewChart(pair, interval) {
        // Convert interval format for TradingView
        const tvIntervalMap = {
            '1min': '1',
            '5min': '5',
            '15min': '15',
            '30min': '30',
            '45min': '45',
            '1h': '60',
            '2h': '120',
            '4h': '240',
            '1day': 'D',
            '1week': 'W'
        };

        const tvInterval = tvIntervalMap[interval] || '15';
        const symbol = `FX:${pair.replace('/', '')}`;

        // Clear existing chart
        const chartContainer = document.getElementById('tradingview_chart');
        chartContainer.innerHTML = '';

        // Create new TradingView widget
        this.chartWidget = new window.TradingView.widget({
            container_id: 'tradingview_chart',
            autosize: true,
            symbol: symbol,
            interval: tvInterval,
            timezone: 'Etc/UTC',
            theme: 'dark',
            style: '1',
            locale: 'en',
            toolbar_bg: '#0a0e1a',
            enable_publishing: false,
            hide_side_toolbar: false,
            allow_symbol_change: false,
            save_image: false,
            backgroundColor: '#0a0e1a',
            gridColor: 'rgba(0, 240, 255, 0.1)',
            studies: [
                'MASimple@tv-basicstudies',
                'RSI@tv-basicstudies'
            ],
            overrides: {
                "paneProperties.background": "#0a0e1a",
                "paneProperties.vertGridProperties.color": "rgba(0, 240, 255, 0.1)",
                "paneProperties.horzGridProperties.color": "rgba(0, 240, 255, 0.1)",
                "scalesProperties.textColor": "#e5e7eb",
                "mainSeriesProperties.candleStyle.upColor": "#10b981",
                "mainSeriesProperties.candleStyle.downColor": "#ef4444",
                "mainSeriesProperties.candleStyle.borderUpColor": "#10b981",
                "mainSeriesProperties.candleStyle.borderDownColor": "#ef4444"
            },
            studies_overrides: {
                "volume.volume.color.0": "#10b981",
                "volume.volume.color.1": "#ef4444",
                "volume.volume.transparency": 70
            }
        });
    }

    showNotification(message, type = 'info') {
        // Simple console notification for now
        console.log(`[${type.toUpperCase()}] ${message}`);
        alert(message);
    }

    // Method to handle chart resizing
    resizeChart() {
        if (this.chartWidget && typeof this.chartWidget.onWindowResize === 'function') {
            this.chartWidget.onWindowResize();
        }
    }
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    const app = new ForexAnalyzer();
    window.forexAnalyzer = app; // Make accessible globally
    
    // Handle window resize for responsive chart
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Resize chart if it exists
            if (app.chartWidget) {
                app.resizeChart();
            } else if (app.currentAnalysis) {
                // Reinitialize chart if it doesn't exist
                const pair = document.getElementById('currencyPair').value;
                const timeframe = document.getElementById('timeframe').value;
                app.loadTradingViewChart(pair, timeframe);
            }
        }, 250);
    });
});
