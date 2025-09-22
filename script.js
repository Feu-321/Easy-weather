// 请替换成你自己的OpenWeatherMap API Key
const API_KEY = '553494c17e96e3c7596b0fe42ff71a6e';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// 获取DOM元素
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');
const loading = document.getElementById('loading');

// 显示加载状态
function showLoading() {
    loading.classList.remove('hidden');
    weatherResult.classList.add('hidden');
    errorMessage.classList.add('hidden');
}

// 显示错误信息
function showError() {
    loading.classList.add('hidden');
    weatherResult.classList.add('hidden');
    errorMessage.classList.remove('hidden');
}

// 显示天气信息
function showWeather(data) {
    loading.classList.add('hidden');
    errorMessage.classList.add('hidden');

    // 更新页面数据
    document.getElementById('city-name').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('temp').textContent = Math.round(data.main.temp);
    document.getElementById('feels-like').textContent = Math.round(data.main.feels_like);
    document.getElementById('humidity').textContent = data.main.humidity;
    document.getElementById('wind-speed').textContent = data.wind.speed;
    document.getElementById('weather-desc').textContent = data.weather[0].description;

    weatherResult.classList.remove('hidden');
}

// 获取天气数据
async function getWeather(city) {
    showLoading();

    try {
        // 构建API请求URL
        const url = `${BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}&lang=zh_cn`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('城市未找到');
        }

        const data = await response.json();
        showWeather(data);

    } catch (error) {
        console.error('获取天气数据失败:', error);
        showError();
    }
}

// 事件监听
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeather(city);
        }
    }
});

// 页面加载时显示示例（可选）
window.addEventListener('load', () => {
    // 可以默认显示一个城市的天气，比如北京
    // getWeather('北京');
});