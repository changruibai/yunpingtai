export const DefectType: Record<string, string> = {
    "ca_shang": "划痕",
    "zhen_kong": "针孔",
    "zang_wu": "脏污",
    "zhe_zhou": "褶皱",
    "zheng_chang": "正常",
    "lie_bian": "裂边",
};

export const DefectTypeReason: Record<string, string> = {
    "ca_shang": `<span><strong>机械碰撞：</strong>在生产、搬运或储存过程中，铝片表面与硬物（工具、机器部件、其他铝片）接触刮擦。</span><span><strong>清洁不当：</strong>使用硬质刷子或含有砂砾的清洁剂擦拭铝片表面。</span>`,
    "zhen_kong": `<span><strong>气体夹杂：</strong>铝液熔炼过程中气体未及时排出，导致冷却凝固时产生微小孔洞。</span><span><strong>杂质混入：</strong>熔炼材料或助剂中含有不纯物质形成孔洞。</span>`,
    "zang_wu": `<span><strong>环境污染：</strong>生产车间尘埃、油污等污染物落在铝片表面。</span><span><strong>操作人员原因：</strong>手汗、油脂或其他异物污染铝片。</span>`,
    "zhe_zhou": `<span><strong>材料受力不均：</strong>轧制或拉伸过程中压力分布不均造成局部变形。</span><span><strong>设备调整不当：</strong>轧机辊距、张力控制不准确，导致铝片出现褶皱。</span>`,
    "zheng_chang": "一切正常",
    "lie_bian": `<span><strong>材料塑性不足：</strong>铝合金组织偏硬、塑性差，在弯曲或拉伸过程中容易开裂。</span><span><strong>杂质或夹杂物过多：</strong>杂质或非金属夹杂集中在边缘，成为裂边的起始点。</span>`
};

export interface HistoryDataType {
    name: string,
    img: string,
    confidence: number,
    time: string,
}

// interface DefectItem {
//     ca_shang?: number;
//     zang_wu?: number;
//     zhe_zhou?: number;
//     zhen_kong?: number;
//     zheng_chang?: number;
// }

export interface ChangeConfigRequest {
    grab_position: string,
    release_position: string,
    speed: string,
    time: string,
}

export interface ArmRequest {
    id: string,
    angle: string,
    switch: string
}


/**
 * 近七日数据类型
 */
// interface WeekendNum {
//     [date: string]: number;
// }

// export interface DefectName {
//     ca_shang: string;        // 划痕
//     zhen_kong: string;       // 针孔
//     zang_wu: string;         // 脏污
//     zhe_zhou: string;        // 褶皱
//     zheng_chang: string;     // 正常
// }
//
// export interface ConfigItem {
//     time: string;
//     speed: string;
//     grab_position: string;
//     release_position: string;
//     defect_name: string; // 原始 JSON 字符串
// }
//
// export interface ParsedConfigItem extends Omit<ConfigItem, 'defect_name'> {
//     defect_name: DefectName; // 已解析后的对象
// }



