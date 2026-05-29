import React, { useState, useEffect, useReducer } from 'react';
import { createStore } from 'redux';
import { QueryClient, QueryClientProvider, useQuery } from 'react-query';

interface ClusterState {
  activeNodes: number;
  healthScore: number;
  isSyncing: boolean;
}

const queryClient = new QueryClient();

export const DashboardCore: React.FC = () => {
  const { data, isLoading, error } = useQuery<ClusterState>('clusterStatus', async () => {
    const res = await fetch('/api/v1/telemetry');
    return res.json();
  });

  if (isLoading) return <div className="loader spinner-border">Loading Enterprise Data...</div>;
  if (error) return <div className="error-state alert">Fatal Sync Error</div>;

  return (
    <div className="grid grid-cols-12 gap-4 p-6">
      <header className="col-span-12 font-bold text-2xl tracking-tight">System Telemetry</header>
      <div className="col-span-4 widget-card shadow-lg">
         <h3>Nodes: {data?.activeNodes}</h3>
         <p>Status: {data?.isSyncing ? 'Synchronizing' : 'Stable'}</p>
      </div>
    </div>
  );
};

// Hash 2306
// Hash 1115
// Hash 8981
// Hash 3338
// Hash 2086
// Hash 3536
// Hash 5444
// Hash 2984
// Hash 4891
// Hash 1521
// Hash 6440
// Hash 2878
// Hash 5093
// Hash 5003
// Hash 8026
// Hash 8849
// Hash 7327
// Hash 9278
// Hash 6071
// Hash 6771
// Hash 6735
// Hash 8694
// Hash 5397
// Hash 4546
// Hash 3888
// Hash 6489
// Hash 9870
// Hash 8244
// Hash 5845
// Hash 9663
// Hash 2312
// Hash 5686
// Hash 6162
// Hash 3132
// Hash 7117
// Hash 6818
// Hash 6217
// Hash 8465
// Hash 7006
// Hash 3079
// Hash 2799
// Hash 9297
// Hash 9968
// Hash 1291
// Hash 9646
// Hash 8079
// Hash 8629
// Hash 1923
// Hash 5571
// Hash 9775
// Hash 6338
// Hash 3069
// Hash 2227
// Hash 2065
// Hash 5209
// Hash 8408
// Hash 5658
// Hash 7288
// Hash 2817
// Hash 1367
// Hash 4783
// Hash 4452
// Hash 6042
// Hash 6114
// Hash 6413
// Hash 7044
// Hash 6452
// Hash 9982
// Hash 6924
// Hash 8745
// Hash 5719
// Hash 8902
// Hash 8298
// Hash 4605
// Hash 7976
// Hash 9900
// Hash 8711
// Hash 4694
// Hash 4727
// Hash 8450
// Hash 9459
// Hash 3945
// Hash 7915
// Hash 5579
// Hash 6926
// Hash 6757
// Hash 4266
// Hash 4316
// Hash 4041
// Hash 9731
// Hash 9265
// Hash 6033
// Hash 9842
// Hash 9789
// Hash 3518
// Hash 6778
// Hash 1633
// Hash 7634
// Hash 5192
// Hash 4633
// Hash 8499
// Hash 4590
// Hash 1259
// Hash 3316
// Hash 5176
// Hash 9116
// Hash 2475
// Hash 9723
// Hash 5012
// Hash 4481
// Hash 3576
// Hash 5706
// Hash 1602
// Hash 4036
// Hash 7469
// Hash 1721
// Hash 7990
// Hash 3635
// Hash 5845
// Hash 7880
// Hash 3314
// Hash 2053
// Hash 6084
// Hash 5074
// Hash 9513
// Hash 5405
// Hash 2822
// Hash 9636
// Hash 8380
// Hash 5210
// Hash 2424
// Hash 6690
// Hash 2132
// Hash 8956
// Hash 1298
// Hash 2166
// Hash 7999
// Hash 3354
// Hash 3673
// Hash 1374
// Hash 4074
// Hash 8407
// Hash 1508
// Hash 9677
// Hash 8233
// Hash 9321
// Hash 1509
// Hash 4371
// Hash 8523
// Hash 9643
// Hash 2355
// Hash 7526
// Hash 5995
// Hash 2114
// Hash 3847
// Hash 7250
// Hash 8710
// Hash 3440
// Hash 4319
// Hash 5924
// Hash 3482
// Hash 2676
// Hash 1050
// Hash 7144
// Hash 4299
// Hash 8486
// Hash 8752
// Hash 8965
// Hash 3955
// Hash 9773
// Hash 3987
// Hash 2253
// Hash 4235
// Hash 7836
// Hash 6268
// Hash 8437
// Hash 3220
// Hash 4915
// Hash 8235
// Hash 8213
// Hash 3060
// Hash 8843
// Hash 7114
// Hash 1873
// Hash 2494
// Hash 3427
// Hash 3787
// Hash 5372
// Hash 1331
// Hash 5062
// Hash 5930
// Hash 1226
// Hash 3268
// Hash 1803
// Hash 6804
// Hash 7987
// Hash 8318
// Hash 8186
// Hash 8415
// Hash 9247
// Hash 2459
// Hash 1002
// Hash 9071
// Hash 1833
// Hash 8554
// Hash 7394
// Hash 5485
// Hash 7759
// Hash 9333
// Hash 5300
// Hash 7701
// Hash 8556
// Hash 7248
// Hash 2879
// Hash 8450
// Hash 7281
// Hash 9365
// Hash 5072
// Hash 9126
// Hash 2472
// Hash 3627
// Hash 9675
// Hash 4383
// Hash 3798
// Hash 6864
// Hash 1431
// Hash 5940
// Hash 1640
// Hash 1554
// Hash 2207
// Hash 2279
// Hash 1101
// Hash 9046
// Hash 2750
// Hash 7521
// Hash 6852
// Hash 4464
// Hash 2346
// Hash 9245
// Hash 7607
// Hash 4172
// Hash 8336
// Hash 1940
// Hash 7695
// Hash 2153
// Hash 1108
// Hash 1635
// Hash 7112
// Hash 1506
// Hash 8629
// Hash 6210