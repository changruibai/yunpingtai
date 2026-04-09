import apiConfig from "../utils/ApiConfig.ts";
import {ArmRequest, ChangeConfigRequest} from "./System.type.ts";


/**
 * 获取设备状态
 */
const getDeviceStatus = () => {
    return apiConfig.instance.get('/device_status');
}

/**
 * 修改设备开关
 */
const editeDevice = (params: any) => {
    return apiConfig.instance.post('/device_control', params);
}

/**
 * 获取历史数据
 */
const getHistoryData = () => {
    return apiConfig.instance.get('/get_history');
}

/**
 * 累计统计数据
 */
const getTotalStatistics = () => {
    return apiConfig.instance.get('/get_num');
}

/**
 * 获取近七日缺陷统计
 */
const getWeekendNum = () => {
    return apiConfig.instance.get('/get_seven_days_num');
}

/**
 * 修改参数
 */
const changeConfig = (data: ChangeConfigRequest) => {
    return apiConfig.instance.post('/change_conf', data);
}

/**
 * 执行动作
 * @param data
 */
const useArm = (data: ArmRequest) => {
    return apiConfig.api8899.post('/use_arm',
        data
    );
}

/**
 * 获取配置
 */
const getConfig = () => {
    return apiConfig.instance.get('/get_conf');
}


/**
 * 获取统计数据
 */
const getStatistic = () => {
    return apiConfig.instance.get('/get_statistics');
}

export default {
    getHistoryData,
    getWeekendNum,
    getTotalStatistics,
    changeConfig,
    useArm,
    getConfig,
    getStatistic,
    getDeviceStatus,
    editeDevice,
};
