
Page({
  /**
   * 页面的初始数据
   */
  data: {
    list: <student[]>[],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    this.getData();
  },

  getData() {
    wx.request({
      url: "https://apifoxmock.com/m1/946406-2579508-default/ybk/members",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      success: (res: any) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        console.log(res.data.data.member_data.data);
        this.setData({
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
          list: res.data.data.member_data.data,
        });
      },
      fail: (err) => {
        console.log(err);
      },
      complete: () => {},
    });
  },
});

export default Page;